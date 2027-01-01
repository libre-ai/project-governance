import { afterAll, describe, expect, test } from "bun:test";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { devNull, tmpdir } from "node:os";
import { dirname, join } from "node:path";

/**
 * The shell of the two reusable workflows, run as delivered: each script is
 * read out of its workflow file and executed against a throwaway repository,
 * so what is tested is what a calling repository pins. The expected verdicts
 * come from the rule each check states, not from its implementation.
 */

const repositoryRoot = join(import.meta.dir, "..", "..");
const scratch = mkdtempSync(join(tmpdir(), "governance-checks-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

const realGit = Bun.which("git");
if (realGit === null) throw new Error("git is required to run these tests");

// No probe may hang the suite.
const processTimeoutMilliseconds = 30_000;

// The probes inherit nothing from the caller: no identity, no signing
// configuration, no personal folder.
const cleanEnvironment: Record<string, string> = {
  PATH: process.env.PATH ?? "",
  HOME: scratch,
  GIT_CONFIG_GLOBAL: devNull,
  GIT_CONFIG_NOSYSTEM: "1",
};

interface Identity {
  readonly name: string;
  readonly email: string;
}

interface Outcome {
  /** null when the process was killed, which the time limit below does. */
  readonly exitCode: number | null;
  readonly output: string;
}

interface WorkflowStep {
  readonly name?: string;
  readonly run?: string;
  readonly env?: Record<string, string>;
}

let sequence = 0;
function scratchPath(label: string): string {
  sequence += 1;
  return join(scratch, `${sequence}-${label}`);
}

async function workflowStep(file: string, job: string, stepName: string): Promise<WorkflowStep> {
  const workflow = Bun.YAML.parse(
    await Bun.file(join(repositoryRoot, ".github", "workflows", file)).text(),
  ) as { jobs: Record<string, { steps: WorkflowStep[] }> };
  const matches = workflow.jobs[job]?.steps.filter((step) => step.name === stepName) ?? [];
  if (matches.length !== 1) throw new Error(`${file}: ${matches.length} step(s) named "${stepName}"`);
  const step = matches[0] as WorkflowStep;
  if (typeof step.run !== "string") throw new Error(`${file}: step "${stepName}" runs no script`);
  return step;
}

function git(cwd: string, args: readonly string[], env: Record<string, string> = {}): string {
  const result = Bun.spawnSync([realGit as string, ...args], {
    cwd,
    env: { ...cleanEnvironment, ...env },
    stdout: "pipe",
    stderr: "pipe",
    timeout: processTimeoutMilliseconds,
  });
  if (result.exitCode !== 0) {
    throw new Error(`git ${args.join(" ")} exited ${result.exitCode}: ${result.stderr.toString()}`);
  }
  return result.stdout.toString().trim();
}

/** Runs a step the way the runner does when no shell is named: `bash -e <file>`. */
function runStep(script: string, cwd: string, env: Record<string, string> = {}): Outcome {
  const file = scratchPath("step.sh");
  writeFileSync(file, script);
  const result = Bun.spawnSync(["bash", "-e", file], {
    cwd,
    env: { ...cleanEnvironment, ...env },
    stdout: "pipe",
    stderr: "pipe",
    timeout: processTimeoutMilliseconds,
  });
  return { exitCode: result.exitCode, output: result.stdout.toString() + result.stderr.toString() };
}

function newRepository(label: string): string {
  const directory = scratchPath(label);
  mkdirSync(directory);
  git(directory, ["init", "--quiet", "--initial-branch=trunk"]);
  return directory;
}

describe("reusable workflows never expand an expression inside a script", () => {
  // An expression expanded in a script is spliced into the shell source: a
  // branch name or a title would be executed. Values reach a script through
  // env only, which is also what lets these tests drive the scripts.
  for (const file of ["reusable-context-hygiene.yml", "reusable-licensing.yml", "ci.yml"]) {
    test(file, async () => {
      const workflow = Bun.YAML.parse(
        await Bun.file(join(repositoryRoot, ".github", "workflows", file)).text(),
      ) as { jobs: Record<string, { steps?: WorkflowStep[] }> };
      const scripts = Object.values(workflow.jobs).flatMap((job) =>
        (job.steps ?? []).flatMap((step) => (typeof step.run === "string" ? [step.run] : [])),
      );
      for (const script of scripts) expect(script).not.toContain("${{");
    });
  }
});

describe("machine-local paths", () => {
  const script = workflowStep(
    "reusable-context-hygiene.yml",
    "context-hygiene",
    "Machine-local paths and absolute symbolic links",
  ).then((step) => step.run as string);

  interface Tree {
    readonly files?: Record<string, string | Uint8Array>;
    readonly links?: Record<string, string>;
  }

  function repositoryWith(label: string, tree: Tree): string {
    const directory = newRepository(label);
    for (const [path, content] of Object.entries(tree.files ?? {})) {
      mkdirSync(dirname(join(directory, path)), { recursive: true });
      writeFileSync(join(directory, path), content);
    }
    for (const [path, target] of Object.entries(tree.links ?? {})) {
      symlinkSync(target, join(directory, path));
    }
    git(directory, ["add", "--all"]);
    return directory;
  }

  async function check(label: string, tree: Tree, env: Record<string, string> = {}): Promise<Outcome> {
    return runStep(await script, repositoryWith(label, tree), env);
  }

  // One faulty line per pattern the check claims. Every line of this list
  // carries the exemption marker as a comment: this file is itself scanned.
  const faultyLines: readonly (readonly [string, string])[] = [
    ["a Linux personal folder", "cd /home/alice/project"], // allow-local-path (fixture)
    ["a Linux personal folder in quotes", 'cwd: "/home/alice"'], // allow-local-path (fixture)
    ["a Linux personal folder in a list of paths", "PATH=/usr/bin:/home/alice/bin"], // allow-local-path (fixture)
    ["a macOS personal folder", "open /Users/alice/Documents/notes.md"], // allow-local-path (fixture)
    ["a file URL", "see file:///home/alice/report.html"], // allow-local-path (fixture)
    ["the folder of root", "cache = /root/.cache/tool"], // allow-local-path (fixture)
    ["a Windows personal folder", "cd C:\\Users\\alice\\project"], // allow-local-path (fixture)
    ["a Windows personal folder escaped as in JSON", '"C:\\\\Users\\\\alice"'], // allow-local-path (fixture)
    ["a Windows personal folder with forward slashes", "D:/Users/alice/project"], // allow-local-path (fixture)
  ];

  for (const [label, line] of faultyLines) {
    test(`fails on ${label}`, async () => {
      const outcome = await check("faulty", { files: { "README.md": "clean\n", "notes.txt": `${line}\n` } });
      expect(outcome.output).toContain(`notes.txt:1:${line}`);
      expect(outcome.output).toContain("::error::1 line(s) carry a machine-local path.");
      expect(outcome.output).not.toContain("OK:");
      expect(outcome.exitCode).toBe(1);
    });
  }

  // The same words where they are not a path of the machine.
  const soundLines: readonly (readonly [string, string])[] = [
    ["a URL whose path goes through home", "https://example.org/home/alice/page"],
    ["a URL whose path goes through Users", "https://example.org/Users/alice"],
    ["a URL whose path goes through root", "https://example.org/root/index.html"],
    ["a relative path through a folder named home", "src/home/index.ts"],
    ["a relative path from the current folder", "./home/alice/file"],
    ["an import alias", 'import Page from "@/home/Page";'],
    ["a path under a variable", "${workspace}/home/alice and $(pwd)/root/file"],
    ["a placeholder instead of an account name", "/home/<name> and /Users/$USER and C:\\Users\\<name>"],
    ["a closing XML tag", "<root><item/></root>"],
    ["a Windows folder that belongs to no account", "C:\\Program Files\\tool"],
    ["a lower-case route", "GET /users/42"],
  ];

  for (const [label, line] of soundLines) {
    test(`passes on ${label}`, async () => {
      const outcome = await check("sound", { files: { "notes.txt": `${line}\n` } });
      expect(outcome.output).toContain("OK: no machine-local path, no absolute symbolic link.");
      expect(outcome.exitCode).toBe(0);
    });
  }

  test("exempts a line carrying the marker, and counts it", async () => {
    const outcome = await check("exempted", {
      files: { "notes.txt": "cd /home/alice/project # allow-local-path\nclean\n" },
    });
    expect(outcome.output).toContain("1 line(s) exempted by allow-local-path.");
    expect(outcome.exitCode).toBe(0);
  });

  test("the marker exempts its own line only", async () => {
    const outcome = await check("exempted-one", {
      files: { "notes.txt": "cd /home/alice/a # allow-local-path\ncd /home/alice/b\n" }, // allow-local-path (fixture)
    });
    expect(outcome.output).toContain("1 line(s) exempted by allow-local-path.");
    expect(outcome.output).toContain("::error::1 line(s) carry a machine-local path.");
    expect(outcome.exitCode).toBe(1);
  });

  for (const [label, target] of [
    ["a POSIX absolute target", "/etc/hostname"],
    ["a Windows absolute target", "C:\\Windows\\notepad.exe"],
  ] as const) {
    test(`fails on a symbolic link with ${label}`, async () => {
      const outcome = await check("absolute-link", {
        files: { "README.md": "clean\n" },
        links: { shortcut: target },
      });
      expect(outcome.output).toContain(`shortcut -> ${target}`);
      expect(outcome.output).toContain("::error::1 symbolic link(s) have an absolute target.");
      expect(outcome.exitCode).toBe(1);
    });
  }

  test("passes on a relative symbolic link", async () => {
    const outcome = await check("relative-link", {
      files: { "docs/README.md": "clean\n" },
      links: { "README.md": "docs/README.md" },
    });
    expect(outcome.output).toContain("1 symbolic link(s) checked");
    expect(outcome.exitCode).toBe(0);
  });

  test("prints a volume whose counters add up to the tracked entries", async () => {
    const outcome = await check("volume", {
      files: {
        "three-lines.txt": "one\ntwo\nthree\n",
        "empty.txt": "",
        "image.bin": new Uint8Array([0, 1, 2, 0, 255]),
      },
      links: { alias: "three-lines.txt" },
    });
    expect(outcome.output).toContain(
      "Examined 4 tracked entries: 1 text file(s) scanned (3 line(s)), 1 symbolic link(s) checked, 2 not scanned (binary, empty or submodule).",
    );
    expect(outcome.exitCode).toBe(0);
  });

  test("fails when no text file was scanned", async () => {
    const outcome = await check("nothing", { files: { "image.bin": new Uint8Array([0, 1, 0]) } });
    expect(outcome.output).toContain("::error::No text file was scanned: the check examined nothing.");
    expect(outcome.exitCode).toBe(1);
  });

  // A git that fails to read is not a git that found nothing. The stand-in
  // fails `grep` only when its arguments hold the given flag, so each of the
  // two readings is proven on its own.
  for (const [label, flag, message] of [
    ["the search", "-n", "the tree was not read"],
    ["the volume count", "-c", "the scanned volume is unknown"],
  ] as const) {
    test(`fails when git cannot read for ${label}`, async () => {
      const standIn = scratchPath("bin");
      mkdirSync(standIn);
      writeFileSync(
        join(standIn, "git"),
        [
          "#!/bin/sh",
          'if [ "$1" = grep ]; then',
          '  for argument in "$@"; do',
          `    if [ "$argument" = "${flag}" ]; then exit 2; fi`,
          "  done",
          "fi",
          `exec "${realGit}" "$@"`,
          "",
        ].join("\n"),
      );
      chmodSync(join(standIn, "git"), 0o755);
      const outcome = await check(
        "unreadable",
        { files: { "README.md": "clean\n" } },
        { PATH: `${standIn}:${cleanEnvironment.PATH}` },
      );
      expect(outcome.output).toContain(`::error::git grep exited 2: ${message}`);
      expect(outcome.output).not.toContain("OK:");
      expect(outcome.exitCode).toBe(1);
    });
  }

  test("fails outside a repository", async () => {
    const directory = scratchPath("not-a-repository");
    mkdirSync(directory);
    const outcome = runStep(await script, directory, { GIT_CEILING_DIRECTORIES: scratch });
    expect(outcome.output).not.toContain("OK:");
    expect(outcome.exitCode).not.toBe(0);
  });

  test("passes on this repository", async () => {
    const outcome = runStep(await script, repositoryRoot);
    expect(outcome.output).toContain("OK: no machine-local path, no absolute symbolic link.");
    expect(outcome.exitCode).toBe(0);
  });
});

describe("DCO sign-offs", () => {
  const step = workflowStep("reusable-licensing.yml", "licensing", "Verify DCO sign-offs");

  const ada: Identity = { name: "Ada Example", email: "ada@example.org" };
  const grace: Identity = { name: "Grace Example", email: "grace@example.org" };
  const forge: Identity = { name: "GitHub", email: "noreply@github.com" };
  const bot: Identity = {
    name: "dependabot[bot]",
    email: "49699333+dependabot[bot]@users.noreply.github.com",
  };
  const signedBy = (identity: Identity): string => `Signed-off-by: ${identity.name} <${identity.email}>`;

  function identityEnvironment(author: Identity, committer: Identity): Record<string, string> {
    return {
      GIT_AUTHOR_NAME: author.name,
      GIT_AUTHOR_EMAIL: author.email,
      GIT_COMMITTER_NAME: committer.name,
      GIT_COMMITTER_EMAIL: committer.email,
    };
  }

  function commit(directory: string, author: Identity, committer: Identity, message: string): string {
    git(
      directory,
      ["commit", "--quiet", "--allow-empty", "--message", message],
      identityEnvironment(author, committer),
    );
    return git(directory, ["rev-parse", "HEAD"]);
  }

  /** A repository holding one accepted commit; returns the directory and that commit. */
  function accepted(label: string): { directory: string; base: string } {
    const directory = newRepository(label);
    return { directory, base: commit(directory, ada, ada, `accepted\n\n${signedBy(ada)}`) };
  }

  interface Case {
    readonly label: string;
    readonly build: (directory: string) => void;
    readonly passes: boolean;
    readonly error?: string;
  }

  const missingAuthor = "::error::Missing author-matching Signed-off-by trailer on";
  const missingForge = "::error::Forge-generated commit";

  const cases: readonly Case[] = [
    {
      label: "a commit signed off by its author",
      build: (directory) => commit(directory, ada, ada, `change\n\n${signedBy(ada)}`),
      passes: true,
    },
    {
      label: "a commit without a sign-off",
      build: (directory) => commit(directory, ada, ada, "change"),
      passes: false,
      error: missingAuthor,
    },
    {
      label: "a commit signed off by somebody else only",
      build: (directory) => commit(directory, ada, ada, `change\n\n${signedBy(grace)}`),
      passes: false,
      error: missingAuthor,
    },
    {
      label: "a sign-off placed below a --- divider",
      build: (directory) => commit(directory, ada, ada, `change\n\n---\nupdated-dependencies: []\n...\n\n${signedBy(ada)}`),
      passes: true,
    },
    {
      label: "a forge commit authored under a noreply address, signed off under another address",
      build: (directory) =>
        commit(directory, bot, forge, "bump\n\nSigned-off-by: dependabot[bot] <support@github.com>"),
      passes: true,
    },
    {
      label: "a forge commit authored under a noreply address, without a sign-off",
      build: (directory) => commit(directory, bot, forge, "bump"),
      passes: false,
      error: missingForge,
    },
    {
      label: "a forge commit whose sign-off names no address",
      build: (directory) => commit(directory, bot, forge, "bump\n\nSigned-off-by: nobody"),
      passes: false,
      error: missingForge,
    },
    {
      label: "a forge merge commit signed off by a maintainer",
      build: (directory) => {
        git(directory, ["switch", "--quiet", "--create", "topic"]);
        commit(directory, ada, ada, `topic\n\n${signedBy(ada)}`);
        git(directory, ["switch", "--quiet", "trunk"]);
        git(
          directory,
          ["merge", "--quiet", "--no-ff", "--message", `merge topic\n\n${signedBy(grace)}`, "topic"],
          identityEnvironment(ada, forge),
        );
      },
      passes: true,
    },
    {
      label: "a forge merge commit without a sign-off",
      build: (directory) => {
        git(directory, ["switch", "--quiet", "--create", "topic"]);
        commit(directory, ada, ada, `topic\n\n${signedBy(ada)}`);
        git(directory, ["switch", "--quiet", "trunk"]);
        git(
          directory,
          ["merge", "--quiet", "--no-ff", "--message", "merge topic", "topic"],
          identityEnvironment(ada, forge),
        );
      },
      passes: false,
      error: missingForge,
    },
    {
      label: "a local commit authored under a noreply address, signed off by somebody else",
      build: (directory) => commit(directory, bot, ada, `change\n\n${signedBy(ada)}`),
      passes: false,
      error: missingAuthor,
    },
    {
      label: "a commit made through the forge by a person, signed off by somebody else",
      build: (directory) => commit(directory, ada, forge, `web edit\n\n${signedBy(grace)}`),
      passes: false,
      error: missingAuthor,
    },
  ];

  function eventEnvironment(event: "pull_request" | "push", base: string, head: string): Record<string, string> {
    // The other event's variables are set to values that would change the
    // verdict if the script read them.
    const zero = "0".repeat(40);
    return event === "pull_request"
      ? { EVENT_NAME: event, PULL_REQUEST_BASE: base, PULL_REQUEST_HEAD: head, PUSH_BEFORE: head, PUSH_AFTER: head }
      : { EVENT_NAME: event, PULL_REQUEST_BASE: zero, PULL_REQUEST_HEAD: zero, PUSH_BEFORE: base, PUSH_AFTER: head };
  }

  for (const event of ["pull_request", "push"] as const) {
    for (const { label, build, passes, error } of cases) {
      test(`${event}: ${passes ? "accepts" : "refuses"} ${label}`, async () => {
        const { directory, base } = accepted("dco");
        build(directory);
        const head = git(directory, ["rev-parse", "HEAD"]);
        const outcome = runStep((await step).run as string, directory, eventEnvironment(event, base, head));
        if (error === undefined) expect(outcome.output).not.toContain("::error::");
        else expect(outcome.output).toContain(error);
        expect(outcome.output).toContain("commit(s) in ");
        expect(outcome.exitCode).toBe(passes ? 0 : 1);
      });
    }

    test(`${event}: prints how many commits it examined`, async () => {
      const { directory, base } = accepted("dco-volume");
      for (const subject of ["one", "two", "three"]) commit(directory, ada, ada, `${subject}\n\n${signedBy(ada)}`);
      const head = git(directory, ["rev-parse", "HEAD"]);
      const outcome = runStep((await step).run as string, directory, eventEnvironment(event, base, head));
      expect(outcome.output).toContain(`Examined 3 commit(s) in ${base}..${head}.`);
      expect(outcome.exitCode).toBe(0);
    });
  }

  test("the step takes its values from the environment variables these tests set", async () => {
    expect(Object.keys((await step).env ?? {}).sort()).toEqual([
      "EVENT_NAME",
      "PULL_REQUEST_BASE",
      "PULL_REQUEST_HEAD",
      "PUSH_AFTER",
      "PUSH_BEFORE",
    ]);
  });

  test("push: a base that is not in the repository is skipped with a warning", async () => {
    const { directory } = accepted("dco-new-branch");
    const head = commit(directory, ada, ada, "unsigned");
    const outcome = runStep((await step).run as string, directory, eventEnvironment("push", "0".repeat(40), head));
    expect(outcome.output).toContain("::warning::Push base");
    expect(outcome.exitCode).toBe(0);
  });

  test("pull_request: a base that is not in the repository fails, it is not zero commits", async () => {
    const { directory } = accepted("dco-unreadable");
    const head = commit(directory, ada, ada, "unsigned");
    const outcome = runStep(
      (await step).run as string,
      directory,
      eventEnvironment("pull_request", "0".repeat(40), head),
    );
    expect(outcome.output).toContain("::error::The commit range");
    expect(outcome.output).not.toContain("Examined");
    expect(outcome.exitCode).toBe(1);
  });

  test("an event without a range fails", async () => {
    const { directory, base } = accepted("dco-event");
    const outcome = runStep((await step).run as string, directory, {
      ...eventEnvironment("push", base, base),
      EVENT_NAME: "workflow_dispatch",
    });
    expect(outcome.output).toContain("::error::No commit range is defined for the event workflow_dispatch");
    expect(outcome.exitCode).toBe(1);
  });
});

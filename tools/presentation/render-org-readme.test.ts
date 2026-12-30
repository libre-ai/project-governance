import { describe, expect, test } from "bun:test";

import { renderOrgSection } from "./render-org-readme";

const status = {
  schema_version: "libre-ai.fleet-status.v1" as const,
  source: "project.v1.yaml cards at each repository's default branch" as const,
  rows: [
    {
      repository: "libre-ai/notebook",
      project: "notebook",
      kind: "product",
      layer: "couche-1",
      summary: "Espace de connaissances local.",
      display: "20 % du périmètre actuellement déclaré",
      maturity: "usable",
      confidence: "medium",
      exposure: "spec-published",
      last_verified_on: "2026-07-30",
    },
    {
      repository: "libre-ai/envelope",
      project: "envelope",
      kind: "satellite",
      layer: "couche-3",
      summary: "Enveloppe d'API canonique.",
      display: "100 % du périmètre actuellement déclaré",
      maturity: "usable",
      confidence: "medium",
      exposure: "spec-published",
      last_verified_on: "2026-07-30",
    },
  ],
};

describe("renderOrgSection", () => {
  test("groups rows by layer under French headings", () => {
    const section = renderOrgSection(status);
    expect(section).toContain("### Produits (couche 1)");
    expect(section).toContain("### Briques structurantes (couche 3)");
    expect(section).toContain("[notebook](https://github.com/libre-ai/notebook)");
    expect(section).not.toContain("Moyeu");
  });
});

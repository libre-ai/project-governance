<!-- SPDX-FileCopyrightText: 2026 Libre AI contributors -->
<!-- SPDX-License-Identifier: CC-BY-4.0 -->

# Review of the retired Notebook header exceptions

- reviewPassId: notebook-headers-337-7faeb5a-01
- Role: candidate-integration
- Mode: candidate-integration, dedicated read-only pass by Codex (OpenAI, gpt-6.3-astra)
- Reviewed commit: `7faeb5a425f86e2e735c2248311a604ec3acd0a8`
- Base commit: `f3f0543a722a21710d1a8c0aade76561b57a9b11`
- Scope: the web-header register and its regression test in PR #337.

The working tree was clean before and after the review. No contract or
conformance vector changed. SHA-256 digests below are over Git blob contents.

| Input | SHA-256 |
| --- | --- |
| Base register | `7d9f47a35271c50e9ab201843165aa6a5ad64bad488b433b3c55caa14b736abb` |
| Reviewed register | `9dfd88d57d68447d0d15936ae11569130680e216350be06e93da26575a341eed` |
| Header checker | `64418d12d11a27d451f4520f727afa5f3daa8cae3eaee2a4d5ecfa3e29ae2489` |
| Header tests | `4eef3413e13481da2c09180281c85f6119faaffd29207b7002cf87dab2130251` |

## Independent checks

1. The local and GitHub heads of `libre-ai/personal-knowledge-workspace` both
   resolved to `125a7168b7de288282ca5928760b8c5eba2e6019`. In that checkout,
   `git ls-files -- apps/notebook/src/server/handler.ts tools/qualification/notebook-core-v2/serve.ts`
   returned only the qualification server. A search for `allowWasmCompilation`
   under the tracked applications found no match.
2. Read both register blobs with `git show <commit>:ecosystem/web-headers-allowlist.v1.yaml`
   and parsed them independently with Bun.YAML. Selecting the retired handler
   in that repository yielded exactly two rules, csp-relaxation (count 1)
   and csp-header-literal (count 2). Removing just those entries from the
   base produced deep equality with the candidate. The policy source, two
   other allowances and eleven server declarations were unchanged.
3. On Linux with Bun 1.4.0-canary.1+57f349f63,
   `bun test ecosystem/check-web-headers.test.ts` passed 48 tests with 105
   assertions. The register test checks the absence of the retired WebAssembly
   relaxation and requires reasons for retained entries.

## Findings

No blocking, major, minor or non-blocking findings. Disposition: ready.
Residual risk: a future application can introduce a new header requirement.
The inventory check must evaluate it against the policy then in force.
This review covers only the register change and its test.

Verdict: approve

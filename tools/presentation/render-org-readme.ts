/**
 * Org profile README table renderer (γ 3.6, design §6.4).
 *
 * Renders the « état des projets » table of `.github/profile/README.md` from
 * the fleet-status projection. The output lives between the project-status
 * sentinels and is never hand-edited.
 *
 * The CLI reads the COMMITTED projection (`ecosystem/projections/
 * fleet-status.v1.json`) — the same file `libre-ai/project-website` ships — so its
 * output is only as fresh as that file. `check-org-readme-drift.ts` fails
 * named when the projection lags the live cards (measured 2026-09-07: a
 * projection last regenerated 2026-08-03 made this CLI reproduce the
 * already-published section byte for byte). Regenerate first with
 * `bun ecosystem/render-fleet-status.ts`, then render.
 *
 * Usage: bun tools/presentation/render-org-readme.ts   (prints the section)
 */
import { STATUS_SECTION_BEGIN, STATUS_SECTION_END } from "../../ecosystem/project-cards";
import type { FleetStatus } from "../../ecosystem/render-fleet-status";

const LAYER_LABEL: Record<string, string> = {
  "couche-1": "Produits (couche 1)",
  "couche-2": "Orchestration (couche 2)",
  "couche-3": "Briques structurantes (couche 3)",
  "couche-4": "Atelier (couche 4)",
  transverse: "Transverse",
  moyeu: "Moyeu",
};

export function renderOrgSection(status: FleetStatus): string {
  const lines: string[] = [
    STATUS_SECTION_BEGIN,
    "<!-- Section générée depuis les fiches project.v1.yaml de la constellation",
    "     (projection fleet-status) — ne pas éditer à la main. -->",
    "",
  ];
  let currentLayer = "";
  for (const row of status.rows) {
    if (row.layer !== currentLayer) {
      currentLayer = row.layer;
      lines.push(`### ${LAYER_LABEL[row.layer] ?? row.layer}`, "");
      lines.push("| Projet | Résumé | Avancement | Maturité | Vérifié le |");
      lines.push("| --- | --- | --- | --- | --- |");
    }
    lines.push(
      `| [${row.project}](https://github.com/${row.repository}) | ${row.summary} | ${row.display} | ${row.maturity} | ${row.last_verified_on} |`,
    );
  }
  lines.push("", STATUS_SECTION_END);
  return lines.join("\n");
}

if (import.meta.main) {
  const status = (await Bun.file(
    new URL("../../ecosystem/projections/fleet-status.v1.json", import.meta.url),
  ).json()) as FleetStatus;
  console.log(renderOrgSection(status));
}

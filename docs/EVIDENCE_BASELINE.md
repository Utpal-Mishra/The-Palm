# The Palm — P0 evidence baseline

This static portfolio release retains the local keyword assistant and adds explicit source/approval controls. It does not implement generative AI, retrieval, embeddings, MCP, a backend or a hiring assessment.

- Source inventory: `data/evidence-inventory.json` contains stable IDs, public provenance locators and a pinned source revision. It inventories only existing published profile records; no contact or private project documents are imported. Published profile claims are self-reported, not independently verified. All inventory items remain pending individual approval and ineligible for a future retrieval index.
- Regenerate the baseline inventory with `node scripts/build-evidence-inventory.cjs`. Its source revision is intentionally fixed to the reviewed snapshot. If the underlying profile changes, review the new revision and update the generator deliberately; do not silently re-label an unreviewed source.
- Run `node scripts/check-evidence-policy.cjs` to validate the P0 release gate. `evidence-policy.js` disables the future retrieval/backend by default; the local assistant can be disabled by toggling localAssistantEnabled and redeploying.
- The current assistant and JD matcher operate in the browser, not a model API. Explicitly label claims as published/self-reported, refuse private details and do not infer current employment. Matching is not a hiring score.
- Keep the existing public NEXUS design link available without exposing an inaccessible source repository; canonical research links refer to the current public project repository.
- Contact form data is processed by the external form provider; do not submit sensitive information. Analytics is opt-in and visitors can revisit their preferences.
- Production uses the existing GitHub Pages application on the master branch. No default branch migration or deletion is part of this release.

Future index builder must require public visibility, approved claim and valid source version before ingestion or query, with separate private credentials and stores. No credentials in this repository. Do not equate public visibility with independent verification. Never index pasted job descriptions or private project-management records.

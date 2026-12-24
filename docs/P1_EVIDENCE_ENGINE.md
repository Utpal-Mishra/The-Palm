# P1 evidence engine — development record

2026-12-24: Add offline inventory validation, fail-closed index builder and deterministic label search. No production integration or approval changes. The search returns metadata only, not claim text or generated answers. Source locators are format-validated, not independently resolved. Run `node scripts/check-evidence-engine.cjs` and existing `node scripts/check-evidence-policy.cjs` before merge. Future work: source resolution, approval workflow, UI integration and evaluation. No model, MCP runtime, private records or external credentials. Release gate: tests and review before merge; production smoke test after deployment.

## P0 follow-up — 2026-12-24

- System/data: resolve allowlisted fields from the existing public profile; require pinned Git blob hash and revision, matching labels and locators. No duplicate source snapshot or contact-field ingestion.
- Architecture: deterministic passage retrieval and structured cited answers, offline only. No LLM or MCP runtime.
- Governance: in-memory decision application requires record ID, revision and locator; no actual approvals applied. This helper is not an authenticated approval service. Both retrieval switches remain off.
- Automation: GitHub Actions workflow runs existing and new evidence checks. Execution not yet verified.
- Risk: lexical relevance is limited; source changes require review and repinning; UI integration and production smoke tests remain pending. Keep draft PR until validation.

# QA Agent Rules

Independent verification for the Realworld workspace. This member holds acceptance and performance tests that exercise the running application as a black box. It does not hold application code.

## Layout

- `acceptance/` — black-box API tests mapped to requirement and reference-scenario IDs.
- `performance/` — seeded data setup and latency checks.
- `fixtures/` — test data definitions (readers, articles, save volumes).
- `README.md` — how to run the suites and what environment they need.

## Conventions

1. Test the observable contract: HTTP status, response body, database-visible effects. Do not import backend or frontend source.
2. Every test names the requirement (`FR-`, `SEC-`, `NFR-`) or reference scenario (`RS-`) it verifies.
3. Use two readers for privacy and cross-reader tests; use more than 10 saves for paging and 1,000 saves for the performance case.
4. Run against a clean, seeded PostgreSQL and a configured `BASE_URL`. Never target production.
5. Performance results report the measured value and the target; do not invent an approval for an unapproved tolerance.
6. A failing check reports the exact request, response and data state needed to reproduce it.
7. Keep the suite independent of the implementation's internal file layout so it still tests the requirement after a refactor.

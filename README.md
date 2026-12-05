# rw-qa

Black-box acceptance and performance tests for the Realworld reading-list feature.

## Prerequisites

- Node.js 16+
- PostgreSQL 15 (running, clean database)
- Running backend API (CAP-2 endpoints available)

## Configuration

Set the following environment variable before running:

```
BASE_URL=http://localhost:4100
```

Point `BASE_URL` to the running backend API. The suite uses this for all HTTP requests.

## Database

The suite seeds its own test data (two readers, articles, saves) through the API before each run. Use a clean PostgreSQL instance — the suite cleans up its own data after each run.

**Never target production.** The suite creates and deletes data that will corrupt a live dataset.

## Running

```bash
npm install
npm test
```

All tests run together. Each test file names the requirement (`FR-`, `SEC-`, `NFR-`) or reference scenario (`RS-`) it verifies.

## Test Structure

- `acceptance/` — black-box API tests mapped to reference scenarios and NFRs
- `performance/` — latency benchmark (p95 at 1,000 saves)
- `fixtures/` — seed data definitions and cleanup

## Output

- Acceptance tests report one result per reference scenario/NFR check
- Performance tests report measured p95 values against the NFR-PERF-001 target (< 300 ms)
- NFR-PERF-002 (compatibility delta) reports the before/after value without a pass/fail verdict (tolerance is unapproved)

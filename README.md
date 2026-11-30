# Rubik's Cube solver entry

Deterministic two-phase Kociemba solver for the make.fun `rubiks-cube-solver-01-run-20261129` bounty.

## Run

```sh
mkdir -p out
MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

The entry reads every id under `/input` (or `MAKEFUN_INPUT_DIR`), parses `cube.txt` in Kociemba URFDLB facelet order, and writes `solution.txt` with space-separated face turns. Search effort is a fixed node budget (`3,000,000` per cube), never wall-clock time, so grading is reproducible.

## Provenance

- `cube.mjs`, `twophase.mjs`: make.fun two-phase baseline, derived from cubejs 1.3.2 (MIT). See `NOTICE`.
- `main.ts`: entry driver, selects the shortest solution found within the node budget and falls back to the baseline's first-solution search.

Payout wallet: `83oeSJWkomMAKzj1FufkPK9dZviqzXz9ZR1Ny1VxDHyR`

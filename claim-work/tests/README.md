# InferRSI tests

Run `python -m pytest` from the repository root on Linux for the full suite.
Pass a directory to run one module, for example `python -m pytest tests/harness`.
CI runs `pytest -n 4 -m "not serial"` with `pytest-xdist`, then `pytest -m serial`.
Mark a test `serial` when it inspects every process of the current user, because
processes from another worker can change its result. Tests must not depend on
collection time, since each worker collects the suite and all workers must agree.
Windows can collect the suite and run the portable parallel-round cases with
`python -m pytest tests/harness/test_parallel_round.py::TestPortableParallelRound`.
Parallel-round execution tests that need POSIX directory descriptors run on Linux.

- Apps covers the CLI, integrations, application workflows, and result views such as the dashboard.
- Benchmark covers task preparation, measurements, and evaluators.
- Campaigns covers model-specific workloads, adapters, and archived campaigns.
- Contracts covers shared types, schemas, and evidence paths.
- Harness covers execution, run state, recovery, and isolation.
- Knowledge covers the library, repository packs, search, and installation.
- Repository covers architecture, evidence archives, release tooling, and smoke tests.
- Skill evaluation covers skill evaluation workflows, their graders, and automation.

Place a new test with the module that owns the behavior. Keep related cases together,
using named parameters when inputs exercise the same contract. Shared test data,
synthetic campaigns, and frozen snapshots live in [fixtures](fixtures/).
Keep probes and support code beside the tests that use them. The repository-wide
installed-wheel check also runs the Harness
session-lock probe against the installed package.
The artifact-copy contract is the test
called `tests/test_artifact_helper_copies.py` in the byte-pinned runtime sources.
Only this guide and the Python package marker live at the root.

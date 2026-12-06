# Attribution and retained notices

This operating graph contains original English operational paraphrases and
small adapted public-API examples grounded in Ascend/pytorch (TorchNPU) and the
pinned Ascend/op-plugin submodule. It does not redistribute compiled libraries,
device kernels or complete upstream test/build trees. Modifications include
workflow restructuring, isolated inputs, finite tiny examples, explicit opt-in
execution and sanitized diagnostics.

TorchNPU source includes Huawei and inherited PyTorch/Caffe2 contributor
attribution. op-plugin source includes Huawei and inherited contributor notices.
Retain the original terms with adapted material:

- TorchNPU source LICENSE
- TorchNPU documentation LICENSE, CC BY 4.0
- op-plugin LICENSE
- TorchNPU third-party notices
- op-plugin third-party notices

These files are copied byte-for-byte from immutable Git blobs; the
retained-license ledger records their
identities and digests. The upstream documentation is
adapted and reorganized rather than reproduced as a guide dump. Source URLs and
revisions are in [repo provenance](repo-provenance.md).

The AREX exact-commit GitHub license resolver returned `NOASSERTION` for
Ascend/pytorch. Every native local-skill entry preserves that source value.
This metadata result does not erase the retained licenses or make a legal
conclusion about licensing. InferRSI's local profile owns structured fields in
SKILL.md metadata; the external verification adapter restores AREX frontmatter
only in a scratch projection. No DisCo managed import is claimed.

# Dependency ownership

Inspect the source pin and actual installed package-manager metadata separately: lockfile compatibility, workspace dependency graph, patches, platform, linker layout, and resolved dependency paths. A matching store path or major version does not prove compatibility, and a root symlink may not satisfy every workspace package.

APFS copy-on-write package imports share storage without sharing a Git checkout; they are neither Git snapshots nor cleanup, and logical sizes do not establish physical reclaim. Follow repository dependency rules and shared-symlink guards; use the repository's approved proof route when an install is incompatible or missing.

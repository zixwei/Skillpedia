# BenchAuditor changes

## 0.1.2

Strengthen receipt verification, trial-level model attribution, and large-cell CSV scanning.

- Reject ungraded and execution-failure receipts (such as `status=harness_failure` with no score or pass flag) on `Accepted` tasks across JSON, JSONL, and CSV, and cross-check cited receipts against `trace_summary*.json` decisions and pass thresholds so failing zero-score retries cannot back `pass-verified`.
- Resolve per-trial model names from sibling receipts and standard trial metadata (`result.json`, `index-row.json`, `config.json`, `metadata.json`, and nested `agent_info`/`config.agent` fields) instead of falling back to task IDs or date folders when primary score receipts omit model fields.
- Raise the CSV parser field-size limit safely across POSIX and Windows so CSV files containing long submissions or trajectories (>128 KiB per cell) scan and validate without aborting.

加强回执校验、多模型归属识别与大字段 CSV 扫描稳定性。

- 拦截无评分及执行失败回执（如无分数无通过标记的 `harness_failure`）通过 `Accepted` 校验（覆盖 JSON/JSONL/CSV），并将引用回执与 `trace_summary*.json` 的扫描判定及通过阈值关联，阻止已判失败的 0 分重试回执混过 `pass-verified`。
- 扫描运行目录时优先从同试次兄弟回执与标准元数据（`result.json`、`index-row.json`、`config.json`、`metadata.json` 及嵌套 `agent_info`/`config.agent`）读取模型名；缺少元数据时避免将题号误标为模型名。
- 跨平台调高 CSV 单字段长度上限（兼容 POSIX 与 Windows），修复单条超 128 KiB 的提交或轨迹字段导致整批 CSV 导入失败的问题。

## 0.1.1

Fix trace-summary coverage, receipt verification parity, and generic run-identity parsing discovered during multi-archive field verification.

- Combine all `trace_summary*.json` files (including across split `batches/` and repeatable `--trace-summary`) when enforcing `run_facts.json`, and trigger whenever a task earns below a known `full_score` (`full_credit_passed < trials`) or records `min_reward == 0`.
- Unify receipt parsing across JSON, JSONL, and CSV: support structured Harbor `task_id` objects (such as `{"path": ".../task"}`), enforce `is_passed=false` and line-level JSONL/CSV failure checks under `pass-verified`, and require explicit `evidence_basis` on every `Accepted` task without silent defaults.
- Improve generic trace scanning: add `scores.json` and `results.json`, read nested `verifier`/`summary` fields in JSONL, resolve truncated run directories against `--task-ids` and preserve `__` inside task IDs via `rsplit("__", 1)`, and avoid double-counting linked wrapper/child receipts referenced via `*_ref`/`*_path` pointers while keeping independent retries distinct.

修复多档案实测中发现的三类通用可靠性问题（不绑定任何特定榜单结构）。

- 修复多份编号摘要导致 `run_facts.json` 校验失效的问题：自动合并同目录及分批父目录下的全部 `trace_summary*.json`（并支持重复传 `--trace-summary`）；已知满分 `full_score` 时，只要任一次低于满分（`full_credit_passed < trials`）或 `min_reward == 0` 即触发扣分说明校验。
- 统一 JSON、JSONL 与 CSV 回执校验逻辑：支持 Harbor 原生结构化 `task_id` 对象，补齐 `is_passed=false` 及 JSONL/CSV 按行校验以堵住失败回执绕过 `pass-verified` 的漏洞，并对所有 `Accepted` 任务强制要求显式填写 `evidence_basis`、取消静默默认值。
- 增强通用目录与 JSONL 扫描：补齐 `scores.json` 与 `results.json`、支持 JSONL 嵌套 `verifier`/`summary` 字段、结合 `--task-ids` 祖先目录匹配与 `rsplit("__", 1)` 准确还原截短或含 `__` 的题号，并对回执内显式路径指针关联的父子回执去重（保留全部证据路径与独立重试计数）。

## 0.1.0

Try the three bundled tasks in your coding agent or reproduce the sample report offline with Python.

- Install the skill in your project with the skills CLI, use the Codex plugin, or download the standalone ZIP.
- Review up to five tasks per batch, check findings against recorded submissions, distinguish scoring defects from minor non-blocking factual limitations without prescribing fixes, and record explicit `evidence_basis` (`pass-verified`, `continuous-scored`, or guarded `fail-only-verified`) on Accepted tasks so continuous-score and hard frontier tasks are not misclassified as Doubtful.
- The English and Chinese guides include JSONL and CSV examples, an annotated report and troubleshooting steps.

在编程助手里试审随附的三道题，或用 Python 离线复现示例报告。

- 可以通过 Skills CLI 安装到项目中，也可以使用 Codex 插件或下载独立版 ZIP。
- 每批最多审查五道题。审查时对照已有提交核实疑点，区分影响评分的缺陷与非阻断次要事实局限，只报告核实问题、不提供修题建议；并在 Accepted 任务中显式记录 `evidence_basis`（`pass-verified` / `continuous-scored` / 受四条门槛约束的 `fail-only-verified`），避免无二值通过线的连续分题与前沿难题被误判为 Doubtful。
- 中英文指南都提供 JSONL 和 CSV 样例、报告解读和常见问题排查方法。

## 0.0.1

Install BenchAuditor as a Codex plugin or a standalone skill. Each review checks for missing records and distinguishes confirmed grading errors from risks that still need verification.

支持安装 Codex 插件或独立版 Skill。审查时会检查运行记录是否缺失，区分已确认的评分错误和待核实的疑点。

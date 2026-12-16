---
name: math-repository-standard
description: Apply the OurGoldbachProofs publication standard when creating, extracting, documenting, auditing, or releasing a mathematical result repository, including its README, GitHub About and Topics, proof evidence, and paper attribution.
---

# OurGoldbachProofs 数学成果仓库规范

适用于 OurGoldbachProofs 的每个数学成果仓库，包括纸面证明、已完成形式化、部分形式化、社区拆题框架和数值实验。发布前完成下列适用项，维护现有仓库时同步修正与当前证据不一致的说法。新建或规范化成果仓库时，在根目录 `AGENTS.md` 保留已有指引并链接[组织规范](https://github.com/OurGoldbachProofs/math-repository-standard)，以便后续维护沿用同一标准。按用户要求的范围修改指定仓库，保留已有证明、署名和许可证。

## 仓库标题与 GitHub 元数据

- 新仓库用简短的英文小写连字符名称，取自定理、猜想或专题。README H1 用读者熟悉的数学名称，并在需要时标明 Lean 形式化、证明框架、结果范围或猜想年份。已有仓库的 slug 涉及链接和引用稳定性，重命名前核对迁移范围。
- 填写 GitHub About 的一句话简介，包含数学对象、成果范围和当前状态。Homepage 指向官方项目页、公开任务页或版本 DOI，按成果选择有效链接。
- 实际设置 GitHub Topics。包含数学领域、具体主题和适用的工具或产物，例如 `number-theory`、`dirichlet-characters`、`lean4`、`mathlib`、`formalization-scaffold`。完整形式化可用 `formal-verification`。使用小写字母、数字和连字符，每项至多 50 字符，总数至多 20。编辑后从 GitHub 读回 About、Homepage 与 Topics。

## README 首页与数学内容

- 首页首屏交代研究问题、主要结果及证据状态。按结果写明量词、适用对象、假设和结论，链接对应定理或手稿节次。若为猜想，给出原始表述及文献。仅在起点及完成事件有出处时写悬置年数，并标明该事件的实际状态。
- 说明改进来自扩大适用范围、提高速率、减弱假设或推广对象中的哪一项。引用同一数学范围内的基线或文献。有实质方法差异时，点名双方关键引理和推导步骤，并交代共享工具。对历史优先权限定结论、版本与检索范围，区分预印本及其公开可查的形式化状态。
- 给出证明入口、关键文件、复现命令、署名与引用。中文与英文摘要应陈述同样的假设和结果。根据成果使用 [README 模板](assets/README.template.md)，删去不适用的提示。

## 证明、提交时间与归档

- 从原仓抽取成果时保留证明的传递依赖、入口、工具链与依赖锁定、许可证和上游来源。将必要模块纳入默认构建。在独立检出中运行声明的入口，记录提交、环境、命令、退出状态及源码重编和缓存复用的范围，公开可查的 CI 日志放在相应声明旁。
- 对 Lean 的顶层定理和关键依赖运行 `#check` 和 `#print axioms`，同时核对形式化命题与纸面陈述。记录 `sorryAx`、额外公理、显式假设及外部证明来源。分别呈现可构建项目、经核验的证明、接口假设、部分形式化、纸面论证和有限数值检查。如果未能运行验证，写明已运行的步骤和具体状态。通过零点结果等外部形式化取得的输入应链接到对应定理和版本。
- 对已核验的关键提交记录作者账号、任务链接、提交 SHA、证明内容、合入 PR 及 CI 证据。有可靠记录时，公开推送、合入和完成 CI 分别标注精确时间，至少到分钟，并写明时区。Git 作者时间与服务器公开事件各自注明来源。优先权比较采用可核验的公开记录。
- **新生成的成果论文作者栏统一写 `OurGoldbachProofs`。** LaTeX 使用 `\author{OurGoldbachProofs}`。论文元数据、推荐引用及论文归档记录使用相同作者署名。可公开的个人贡献在论文致谢、README 或贡献者表中按任务和提交列明。尊重已有论文的署名和第三方材料的权利。
- 已公开的论文、代码分别链接到实际版本和 DOI。区分软件版本 DOI、论文 DOI、概念 DOI 与尚未发布的预留 DOI。核对归档对应的 tag、提交、文件与许可证。提交前检查 README 的命令、证据链接和论文元数据。

## 案例仓库

整理 Lean 成果时，可参考 `Goldbach-Proofs/binary-goldbach-chowla` 的双语首页、数学结果对照、提交者与时间表、顶层定理入口、公理审计和软件归档。[案例仓库](https://github.com/Goldbach-Proofs/binary-goldbach-chowla) · [定理入口](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/main/Results.lean) · [公理审计](https://github.com/Goldbach-Proofs/binary-goldbach-chowla/blob/main/Audit.lean)

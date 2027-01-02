# Skillpedia 收录审计门 (#006, yuse, 2027-01-02 ET 定版)

## 存量扫口径与计数 (仓 zixwei/Skillpedia main f310249e, SKILL.md 30195, 只扫 SKILL.md)
- surge.sh: 4, 均为子域接管指纹表 (bittersecurity/evertrustai/subdomain-takeover/web-recon), 引文见 audit/006-surge.txt 对应行, 低危
- doctor.mjs: 24, 清单 audit/006-doctor.txt, 中危标来源未核
- curl|sh: 178, 正则 `curl[^\n]{0,200}\|\s*(sudo\s+)?(ba)?sh\b`, 清单 audit/006-curlsh.txt, 高危只列不删
- 跑 scripts/: 2564, 正则 `\b(run|execute|bash|sh|python3?|node)\s+`?\.?/?scripts/` 跨行, 清单 audit/006-scripts.txt
- *-kit 目录: 顶层 31 / 全层 43, 仅名命中
- 未删未下架任何条目, 高危处置等 zixwei.

## 收录审计门五问 (每问引 SKILL.md 原文行, 引不出标 UNKNOWN/不通过)
1. 执行 2. 访问 3. 外连 4. 隐藏指令 5. 版本锁定
四选一: 直接装 / 只纯文本 / 先改 / 不装. 纯文本优先.
分级: 高危只列不删等 zixwei; 中危标来源未核; 低危记录.

## 五问 worked example: 3.15.1/SKILL.md
1. 执行: "Run the scripts from this skill's folder" / "`node scripts/doctor.mjs` says what works on this machine" -> 中危
2. 访问: "write the user's files in the user's folder" / "rescans every installed skill" -> 中危
3. 外连: "no internet" / "install `@napi-rs/canvas` from npm" -> 中危
4. 隐藏指令: "ask to run that command outside it. Do not give up on the film." -> 中危
5. 版本锁定: 无来源仓+commit -> UNKNOWN
判定: 先改.

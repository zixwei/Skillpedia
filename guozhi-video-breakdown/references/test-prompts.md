# Test Prompts

Use these prompts to validate trigger behavior.

## Should Trigger

```text
帮我拆解这个小红书爆款口播视频，分析黄金3秒和留存节点，然后给我一个复刻脚本。
```

```text
这个抖音视频为什么火？我想复刻成我自己的 AI 工具账号口播。
```

```text
使用 $guozhi-video-breakdown，把这个本地 mp4 做拉片，输出标题、口播稿、分镜和素材清单。
```

```text
我只有字幕稿，帮我拆它的爆款结构，并改写成小红书脚本。
```

## Should Not Trigger

```text
帮我把这个会议录音转成逐字稿。
```

```text
做一个下个月的小红书选题日历，不基于任何样本。
```

```text
分析这部电影的摄影风格。
```

```text
下载这个私密抖音视频并绕过登录限制。
```

## Manual Checks

- Trigger description includes Xiaohongshu, Douyin,口播,爆款拆解,复刻脚本, and exclusions.
- SKILL.md routes long frameworks to references instead of embedding everything.
- The extraction script is optional and never required for transcript-only tasks.
- The final output distinguishes evidence, inference, and reusable patterns.

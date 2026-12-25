---
name: valmera-first-edit
description: Connect Valmera’s editing tools to a specific recording, inspect the source, preview a focused edit and export the approved MP4.
---

> 边界:付费账号/API 调用须用户当次同意, 密钥只走密钥库。

# Edit recorded video with Valmera

Use this workflow when the user wants to edit footage they already have in Valmera.

1. Locate the intended project with Valmera’s project listing and inspection tools. Use the project title or identifier provided by the user. If the footage has yet to be uploaded, point them to Valmera Studio and pick up the edit once the project is available.
2. Inspect the transcript and relevant frames. Use those observations and the user’s brief to locate the edit, then apply it with the tools available from the active Valmera connector.
3. Render and inspect the preview. Identify the actual changes and give the user the rendered preview or its link. For a cutaway or caption revision, check both boundaries and the surrounding footage.
4. When the user requests the final file, export the reviewed edit. Report the returned MP4 link when the export completes.

Request templates and recorded results are in the [Valmera MCP examples](https://github.com/ABO3SKRALMASAOODI/valmera-mcp/blob/main/docs/README.md).

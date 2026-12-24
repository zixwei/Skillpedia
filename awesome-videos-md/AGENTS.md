# For AI agents

If someone asked you to make a video with this repo:

1. Find the style they named in [`styles/index.md`](styles/index.md). If they named none, show them the list and ask.
2. Download only that style's folder:

   ```
   git clone --depth 1 --filter=blob:none --sparse https://github.com/VideoAEO/awesome-videos-md
   cd awesome-videos-md
   git sparse-checkout set styles/<style-folder>
   ```

   The sparse checkout also brings the files at the top of the repo, including [`tools.md`](tools.md): which tool to use for each job, and why.

3. Open `styles/<style-folder>/VIDEO.md` and follow it from "Start here", including the style's live page on videoaeo.com that it links to. Together they are the only source of rules for the video. Do not build from the README or from memory of the style.

Every style runs the same six stages: ask what video, script, wait for a yes, storyboard, wait for a yes, build. Never make the storyboard before the script is approved. See [`playbook.md`](playbook.md).

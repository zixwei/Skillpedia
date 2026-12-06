# 44 Cinematic Camera Angles Prompt Guide for AI Video (Digital Windows AI)

<!-- cli:start -->
> Install from your terminal: `npx @subclip/community-skills install camera-angle-prompts-guide`
<!-- cli:end -->

A Subclip community skill that turns a list of 44 camera angles into something an agent can use: pick the right angle for the feeling, write the prompt, decide whether Subclip can fake it with a crop, zoom or keyframe or needs a video model, quote the credits, and pair the angles into a cut.

Includes our own guide: how to choose angles, a prompt formula, an angle by emotion and use case table, and pairing rules.

## Install

Add this skill from **Skills > Community** in Subclip, or point your agent at this folder. It works with Claude Code, Codex, Cursor and the in-app agent through Subclip's MCP tools.

## Files

- `SKILL.md`: the workflow the agent follows.
- `references/angle-index.md`: all 44 angles with where each one is written.
- `references/height-and-distance.md`, `references/viewpoint-and-framing.md`, `references/camera-moves.md`, `references/lens-and-focus.md`: 31 angles in full, with a camera sentence, a tip and the Subclip route for each.
- `references/prompt-formula.md`, `references/our-guide.md`, `references/subclip-tools.md`.
- `examples/`: one illustrated frame per angle (fictional runner on a footbridge), numbered `01` to `44` in the same order as `references/angle-index.md` (file `NN-<angle>.jpg`), plus a capability video.

## How it relates to ai-camera-shots

13 of the 44 angles overlap with the `ai-camera-shots` skill, so this skill points there by slug instead of repeating them. It writes the other 31 in full.

<!-- examples:start -->

## Examples

<p align="center"><img src="https://subclipweb.subclip.app/agent-skills/community-readme/camera-angle-prompts-guide/capability-camera-angles.gif" alt="Capability reference, ten camera angles in one montage with labels" width="480"><br><sub>Capability reference, ten camera angles in one montage with labels Play with sound</sub></p>

<p align="center"><br><sub>1. Eye level: camera at the subject's eyes, neutral and honest</sub></p>

<p align="center"><br><sub>2. Low angle: camera below, tilted up, subject feels powerful</sub></p>

<p align="center"><br><sub>3. High angle: camera above looking down, subject feels small</sub></p>

<p align="center"><br><sub>4. Bird's eye: straight down from overhead, the god view</sub></p>

<p align="center"><br><sub>5. Worm's eye: camera on the floor, subject towers above</sub></p>

<p align="center"><br><sub>6. Over the shoulder: behind one shoulder, we share her view</sub></p>

<p align="center"><br><sub>7. Close up: the face fills the frame, emotion first</sub></p>

<p align="center"><br><sub>8. Extreme close up: one feature, the eyes, tells the story</sub></p>

<p align="center"><br><sub>9. Medium shot: waist up, face plus body language</sub></p>

<p align="center"><br><sub>10. Full body: head to toe, posture and wardrobe</sub></p>

<p align="center"><br><sub>11. Wide shot: the subject in her world, place established</sub></p>

<p align="center"><br><sub>12. Extreme wide: tiny subject, scale and isolation</sub></p>

<p align="center"><br><sub>13. Dutch angle: frame rolled about 20 degrees, unease</sub></p>

<p align="center"><br><sub>14. POV: first person, the viewer becomes a character</sub></p>

<p align="center"><br><sub>15. Tracking: camera travels beside the subject</sub></p>

<p align="center"><br><sub>16. Dolly in: steady glide forward for emphasis</sub></p>

<p align="center"><br><sub>17. Dolly out: pull back to reveal the world</sub></p>

<p align="center"><br><sub>18. Orbit: arc around the subject for a hero moment</sub></p>

<p align="center"><br><sub>19. Crane: rising reveal to a bigger scale</sub></p>

<p align="center"><br><sub>20. Drone: aerial sweep over the whole space</sub></p>

<p align="center"><br><sub>21. Whip pan: fast blur that slams into the next moment</sub></p>

<p align="center"><br><sub>22. Profile: clean side view of the face</sub></p>

<p align="center"><br><sub>23. Cowboy shot: head to mid-thigh, attitude and hands</sub></p>

<p align="center"><br><sub>24. Insert: detail of hands and objects, face out of frame</sub></p>

<p align="center"><br><sub>25. Reflection: we see her only in a mirror</sub></p>

<p align="center"><br><sub>26. Dirty frame: soft foreground object adds depth</sub></p>

<p align="center"><br><sub>27. Rack focus: focus shifts from foreground to subject</sub></p>

<p align="center"><br><sub>28. Tilt reveal: tilt up the body, the face lands last</sub></p>

<p align="center"><br><sub>29. Hidden camera: a real object blocks the frame, we feel watched</sub></p>

<p align="center"><br><sub>30. Crash zoom: sudden fast punch-in for shock or comedy</sub></p>

<p align="center"><br><sub>31. Snorricam: face locked, the world swings around it</sub></p>

<p align="center"><br><sub>32. Dolly zoom: vertigo, background stretches behind a steady face</sub></p>

<p align="center"><br><sub>33. Barrel roll: the whole world turns over and lands level</sub></p>

<p align="center"><br><sub>34. Fisheye: ultra wide glass bends the room, playful</sub></p>

<p align="center"><br><sub>35. Ground level: camera on the floor, feet first, world towers above</sub></p>

<p align="center"><br><sub>36. Knee level: low but whole figure in frame</sub></p>

<p align="center"><br><sub>37. Hip shot: raw, loose camera held at the hip</sub></p>

<p align="center"><br><sub>38. Frame within a frame: a doorway boxes the subject in</sub></p>

<p align="center"><br><sub>39. Split diopter: near and far both sharp</sub></p>

<p align="center"><br><sub>40. Macro: intimate texture and tiny detail</sub></p>

<p align="center"><br><sub>41. Handheld: loose camera that breathes, real and urgent</sub></p>

<p align="center"><br><sub>42. Steadicam: smooth glide with the character</sub></p>

<p align="center"><br><sub>43. Pedestal up: camera rises straight up without tilting</sub></p>

<p align="center"><br><sub>44. Slow pan: camera turns on the spot to find her</sub></p>

<p align="center"><sub>Our own illustrated frames. Image: gpt-image-2 (Codex CLI). Video montage built in HyperFrames. Angle list from the guide by Digital Windows AI.</sub></p>

<!-- examples:end -->

## Credits

The 44 camera angle names and the idea of one prompt per angle come from the free guide [44 Cinematic Camera Angles: The Prompt Guide](https://www.digital-windows.co.uk/guides/camera-angles) by Digital Windows AI (Liverpool, UK; author on Instagram as @digital_windows_ai). The guide states no license. All wording, prompts, tips, tables and images here are our own and no content of the guide is copied. Permission has not been confirmed. If you are the owner and want a change or removal, open an issue.

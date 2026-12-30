# Sound: Resol method + the user's request
Sound is never designed from this skill's own taste. It comes from the **Resolui motion-sound** skill and what the user asks for.

## Install (once)
```bash
git clone https://github.com/Aymendjmax/Resol-ui-motion-sound-skill.git
cd Resol-ui-motion-sound-skill
pip install -r resolui/requirements.txt
mkdir -p ~/.claude/skills && cp -r resolui ~/.claude/skills/resolui-motion-sound
```
Other agents: copy `resolui/` into their skills folder, or point the agent at `resolui/SKILL.md`. Then read that SKILL.md and follow it.

## Rules
1. Add sound only **after** picture is approved, from the finished silent video.
2. Ask what the user imagines (Resol's interview). Their request wins.
3. Every sound has a named cause on screen or in the request. No cause, no sound.
4. A `library/` guide that calls for music or effects without a stated reason: **ignore its audio advice**.
5. Footage with speech: keep the original voice, keep effects well under it, and check the mix.
6. If Resol cannot be installed, say so and deliver without added sound.

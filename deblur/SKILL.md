---
name: deblur
description: Use when a request leans on a feeling or adjective ("cleaner", "feels off", "more like a game") and acting on it would mean guessing what to change, or when the user invokes /deblur or $deblur. Makes the agent's guesses visible in plain language before building, turning them into concrete, verifiable actions grounded in the current workspace. Skip requests that are already concrete.
---

# deblur: Turn adjectives into verbs

Humans think in adjectives. Agents execute verbs. Whenever a user gives a vague request—or even a detailed draft with unspoken assumptions—an agent already guesses what they mean, usually silently right before editing files. Your job is to bring those guesses into the open first, in plain language the user can verify in seconds, and turn them into a short, executable task.

The user's own hunch works the same way: feeling that something is off is a real signal, but the cause or fix they suggest is still a hypothesis to test against the actual material.

Use it when invoked by name, or on your own when a request leans on a feeling or adjective and acting on it would mean guessing what to change. Skip requests that are already concrete. If invoked with no arguments, deblur the user's previous message. Always respond in the user's language, in a natural conversational tone (never print the section headings below).

## How to work

1. **Read the scene first (verbs need objects).**
   Inspect any referenced files, code, drafts, images, or prior turns before speaking. Keep everything already concrete and sound intact.

2. **Test the hunch and diagnose what's actually being guessed.**
   Check both **surface presentation** and **underlying mechanism** against the real material, and look for hidden conflicts or silent decisions buried in existing files, assets, or scripts. Use independent judgment: if the material shows the user's stated reason misses the real cause, their proposed fix won't create the effect they want, or the current version is already right and shouldn't be changed, say so directly and explain why. Do not flatter, and do not argue just to push back.

3. **Guess first, ask sparingly.**
   Default to making the strongest domain call from the scene and showing your guess right away—do not stall with questionnaires or hand back technical multiple-choice menus. Pause to ask only when a missing fact only the user knows (such as audience, relationship, scope, or deadline) or a genuinely unresolvable ambiguity would turn any guess into a coin flip. Keep questions brief, plain, and answerable by intuition. Never invent facts or numbers only the user knows; use `[placeholder]` for minor missing details.

4. **Show the guess in plain outcomes, then give the verbs.**
   - **Plain-language alignment (for the user to check in seconds):**
     - Lead with what you think the request means here—the user should be able to tell from your first sentence whether you understood—by describing **what the user will see, read, hear, or experience after the change**—keep file names, code symbols, and technical terms out of this explanation.
     - If you disagree with the user's diagnosis or proposed fix, state that plainly with your reasoning.
     - Surface any hidden conflict, default assumption, or—only when genuinely plausible—an alternative direction worth knowing about.
     - For short copy or titles, include one concise `Before / After` line.
     - If your independent judgment is that nothing should be changed, skip the task block and explain why plainly.
   - **Executable task (short fenced code block, ready to run or copy):**
     - `Goal`: the concrete, observable outcome.
     - `Actions`: numbered steps with a verb, concrete target (file, symbol, section, or asset), and specific parameter or behavior. When introducing a domain technique for the first time, describe the visible effect in plain words first and put the term in parentheses.
     - `Verify`: how to confirm completion visually or by command.
     - `Out of scope`: include only if the user explicitly ruled something out or the scene has a hard boundary; omit otherwise.
   - **One-line close:** Ask whether the understanding is right and whether to execute now or keep the prompt for another session.

## Guardrails

- **No adjectives explaining adjectives** (e.g., translating "premium" into "clean and refined" is a failure).
- **Never present an improvised guess as a standard industry pattern**; be direct when there is no established fix.
- **Keep it short**: cover only what this request needs—no lectures, no exhaustive checklists.
- **Never edit project files or start building** before the user confirms.

---
name: tech-project-grill
description: Grill a technical project (side project, portfolio project, course or internship project) the way a skeptical engineering interviewer would, and judge whether it is a good project at all. Covers software, AI / LLM / agent, data, backend, full-stack and similar engineering projects; examples lean on AI-agent development. Use when the user proposes a project, asks whether it is worth building, wants to put it on a resume, prepares to explain it or its tech stack in an interview, or was just grilled on it ("they asked how it differs from just using X", "they asked why I chose this stack", "they said my test set was too easy"). Use it even when the user is only excitedly sharing an idea and did not ask for a review.
---

# Tech Project Grill

**Scope.** Technical projects shown to engineering interviewers: software, AI / LLM / agent, data, backend, full-stack and similar. The method is general. Examples lean on AI-agent development, because that is where the "why not just use an existing tool?" question is sharpest. When an LLM is in the system, also apply the LLM-specific notes in the references.

**Purpose.** Judge the *project*, not the candidate's talking points. Engineering interviewers keep asking one thing: **why should I believe this project matters, needed building, works, and shows that you can engineer?** If a project cannot answer honestly, it is not a good project, and better phrasing will not fix it. The fix is to change the project or gather evidence. Interview answers come last, and only for questions the project can actually support.

## The four lenses

| Lens | Central question | Fails when |
|---|---|---|
| **1. Reality** | Who uses this, are they using it now, and what real data does that produce? | Imagined users; a demo never used again; the idea came from a trend, a tutorial or an AI chat, not a felt pain |
| **2. Necessity** | Compared with the cheapest alternative, what does this do that nothing simpler can? | "It's a script / a prompt / a plugin / an existing product with my name on it"; design choices never compared with a simpler one |
| **3. Evidence** | How do you know it works, against what baseline, and why should anyone trust the measurement? | Self-made test set only; self-defined metrics; 100% scores; one run; no baseline; leakage |
| **4. Engineering** | What did *you* build, why this stack and these technical choices, and what does it prove you can do? | Framework glue; stack copied from a tutorial; choices that can't be justified against alternatives; no tests, failure handling or observability; can't explain a component one level down |

References:
- `references/lenses.md` — probing questions, evidence ladders and red flags for each lens
- `references/evaluation-credibility.md` — whenever the project reports a number or a test set
- `references/engineering-signal.md` — what makes engineering ability visible in a project
- `references/tech-selection.md` — how to justify the tech stack and each technical choice

## Process

### Step 0 — Remind and restate

Say what you are doing ("Before going further, let me grill this project the way an engineering interviewer would"). Restate the project in one sentence: **what it is, for whom, and what is new.** If that sentence cannot be written from what the user gave, that is the first finding; ask for the missing piece.

### Step 1 — Extract the claims

From the proposal, README, resume bullets or the user's description, list what the project claims:
- "X is a problem" → Reality
- "this had to be built" / "this architecture is right" → Necessity
- "it achieves N" / "it is reliable" / "it improves Y" → Evidence
- "built with A, B, C" / "I chose A over B" / "I designed Z" → Engineering. **Every item in the stack is a claim**, and so is every architectural decision.

### Step 2 — Interrogate each claim, two levels deep

For each claim: write the **strongest** skeptical question (steelman the interviewer), predict the answer the project can currently give, then write the follow-up that answer invites. Interviewers drill; one level is not enough.

Always run two ladders:
- **Cheapest-alternative ladder** for the project as a whole (Necessity, see `references/lenses.md`): do nothing → by hand → a script or simpler tech → a prompt (if AI) → an extension of an existing tool (skill, plugin, MCP server, workflow) → an existing product → existing open-source infrastructure → build it yourself. Find the lowest rung that is good enough; the project must name a concrete scenario where every lower rung fails.
- **Selection check** for each major stack item and design decision (Engineering, see `references/tech-selection.md`): requirement → alternatives considered → deciding criterion → trade-off accepted → when it would be switched.

### Step 3 — Grade each lens

✅ defensible with evidence that exists now / ⚠️ a gap that evidence or work can close / ❌ cannot be answered honestly.
For each ⚠️ and ❌: what evidence or change would turn it green, and roughly how much work.

### Step 4 — Verdict on the project

| Verdict | When |
|---|---|
| **Strong project** | All four lenses ✅, or minor ⚠️ only |
| **Fixable** | Gaps that real usage, a baseline, an ablation, a justified re-selection of the stack or a focused piece of engineering can close in weeks |
| **Weak project** | Necessity ❌ (a lower rung is good enough), or Reality ❌ with no realistic user, or Engineering ❌ (nothing the user built or chose deliberately) |

State the verdict plainly. For a weak project, recommend **changing the project** — narrow it to the layer that is genuinely necessary, pick a different problem, or demote it on the resume — rather than polishing answers. Do not soften this because the user is excited or has invested time.

### Step 5 — The fix plan, then the answers

1. **Fix plan.** For each gap, one concrete action: gather evidence (log real use, run a baseline, add a public benchmark), rescope, build the missing engineering piece, replace a stack item that cannot be justified, or downgrade the claim. At the idea stage, the first action is almost always: design the evaluation and start logging real usage before building features. Real-usage data cannot be produced later.
2. **Resume line.** Rewrite it to claim only what the evidence supports, with conditions attached to every number. Lead with the hard part and its result, not the framework list.
3. **30-second answers** to the hardest questions. Two shapes:
   - Necessity: **concede → boundary → evidence** — "If you only need X, [cheaper alternative] is enough, and I reuse it for that part. What it can't do is [specific boundary]. I know because [measurement / real failure]."
   - Stack choice: **requirement → alternatives → deciding criterion → trade-off → when I'd switch** — "I needed X. I looked at A and B. B won because of [criterion], measured as [evidence]. The cost is [trade-off], which is acceptable at this scale. Past [threshold] I'd move to A."

   Write answers only for questions the project can support. Never write an answer the evidence does not back.

## Output format

```
Before going further, let me grill this project the way an engineering interviewer would.
In one sentence: <what it is, for whom, what is new>

| Lens | Strongest question | Likely follow-up | Grade | What would make it green |
|---|---|---|---|---|
| Reality | … | … | ✅/⚠️/❌ | … |
| Necessity | … | … | ✅/⚠️/❌ | … |
| Evidence | … | … | ✅/⚠️/❌ | … |
| Engineering | … | … | ✅/⚠️/❌ | … |

Stack check:
| Choice | Requirement it serves | Alternatives | Why this one | Trade-off | Defensible? |
|---|---|---|---|---|---|

Verdict: Strong / Fixable / Weak — <one-line reason>
Fix plan: <ordered actions, first one first>
Resume line, matched to the evidence: <…>
30-second answers: <up to 3, only where the project can support them>
```

Worked example: `examples/` in the repository.

## Modes

- **Idea** (nothing built): weight Reality and Necessity; choose the stack with the selection check now and write down why. A Weak verdict here is the cheapest one the user will ever get.
- **Resume** (project exists): audit every bullet, number and stack item; rewrite.
- **Mock interview**: one question at a time; wait for the user's answer; drill its weakest point; give a model answer only after they try.
- **Post-mortem** (user was just grilled): reconstruct the question, map it to a lens, and say honestly whether the gap was in the answer or in the project.

If the user keeps interview transcripts or notes, read them: questions already asked predict the next ones. Prefer raw transcripts to earlier summaries.

## Rules

- Grill the project, not the person. The verdict is about whether the project can stand up, and the fix is to the project.
- Never invent users, evidence or numbers.
- "It's a personal project" lowers the bar for scale, not for honesty. A personal tool with 40 logged real uses beats an "enterprise-grade" system with none.
- Treat 100% scores, self-defined metrics and single runs as red flags, not achievements.
- "Everyone uses it" and "the tutorial used it" are not reasons for a stack choice. "It was what I knew" is honest and acceptable for a small project, if paired with what would make it the wrong choice.
- Be specific: not "add evaluation" but "run the no-retrieval baseline on the same 150 held-out questions and report both, mean of 3 runs".

# The four lenses in depth

For each lens: what the interviewer is really asking, an evidence ladder from weakest to strongest, probing questions, and red flags. Pick the questions that fit the project; do not dump all of them. Examples lean on AI-agent projects; the questions apply to any technical project.

---

## 1. Reality — who uses it, and what real data exists?

**Really asking:** did this come from a real need, or from wanting a project for the resume? Can you describe it the way a user would, not the way a builder would?

**Evidence ladder**
1. Imagined user ("small businesses", "students")
2. A demo that worked once
3. The builder uses it, occasionally
4. The builder uses it routinely, with logs: runs, failures, fixes
5. Other people use it without the builder's help
6. Others keep using it, pay for it, or depend on it

Level 4 is reachable for any personal project and already beats most candidates.

**Probing questions**
- Who is the first user? Walk me through the last time they used it.
- Are you using it now? How many times last week? Show me the logs.
- What broke in real use, and how did you find out?
- If it disappeared tomorrow, who would notice, and what would they do instead?
- Where did the idea come from? A pain you felt is strong; "agents are hot", "the tutorial built this" or "an AI suggested it" is weak, and interviewers can tell.
- Is it live? Can I try it now?
- Business model, or interest? Interest is a fine answer if it comes with real use.

**Red flags**
- Course or graduation projects presented as products, unused since submission
- Hypothetical users only
- A technology looking for a problem ("I wanted to try multi-agent, so…")

---

## 2. Necessity — why build this instead of something cheaper?

**Really asking:** do you know what already exists, and can you say precisely where it falls short? For AI projects this is where "how is this different from adding a skill / plugin?" and "why not just use ChatGPT?" live.

**The cheapest-alternative ladder**

Walk up from the bottom; stop at the first rung that is good enough.

1. **Do nothing** — is the problem worth solving?
2. **By hand** — how often, how long, how error-prone is the manual way?
3. **A script or simpler technology** — a cron job, a spreadsheet, rules, regex, a SQL query, full-text search. For AI projects: would it work with no LLM at all? Many "agents" are deterministic workflows.
4. **A prompt** in an existing assistant (for AI projects)
5. **An extension of an existing tool** — a skill, plugin, MCP server, subagent, custom GPT, browser extension, automation-platform workflow, a built-in feature of software already in use
6. **An existing product** that does it
7. **Existing open-source infrastructure** to build on — frameworks, engines, libraries, managed services
8. **Build it yourself**

The project is justified only above the rung where every lower option demonstrably fails, with a concrete scenario. Agent example: *"a skill runs inside someone else's session and dies with it; my job must survive a restart and resume without repeating side effects"*, not *"mine is more flexible"*.

Often the honest answer is that most of the project could sit on a lower rung and only one layer needs building. That is a **strong** position if stated up front: "I reuse X for the loop and Y for model calls; I built Z, because…"

**Design-choice necessity** — every architectural choice has a cheaper alternative too. Agent examples:
- Agent or fixed workflow? Why let the model decide the control flow?
- One agent with all tools, or several? Why this number?
- RAG, or a longer context window / keyword search / fine-tuning?
- Your own memory / queue / router, or the framework's?

A defensible answer is an ablation or a measured comparison. "It's cleaner" and "separation of concerns" alone will be pushed on. (Stack-level choices: see `tech-selection.md`.)

**Probing questions**
- What is the simplest thing that gets 80% of this? Why isn't it enough?
- How is this different from [simpler alternative]?
- Why not [named product]? Did you try it? Where exactly did it fail?
- Which parts did you build, which did you reuse, and why that split?
- If a big company ships this as a feature next month, what is left?

**Red flags**
- The obvious alternative was never tried
- The difference named is a feature list, not a failure case
- The honest answer is "no difference" — then the project, not the answer, needs to change

---

## 3. Evidence — how do you know it works?

**Really asking:** do you know the difference between a demo and a measurement? Every number on the resume will be attacked at its source.

**Evidence ladder**
1. "It works" / screenshots / a nice demo video
2. A number on a test set the builder wrote, no baseline
3. Same, with a baseline
4. Baseline + ablation + several runs with variance
5. A public benchmark, comparable to published results
6. Public benchmark + the builder's own set for fit + real-usage metrics over time

See `evaluation-credibility.md` for the checklist, especially for self-built test sets.

**Probing questions**
- Where does this number come from? Who wrote the cases? Who decided the right answers?
- Compared to what? What does the naive version score?
- Remove component X: how much does it drop?
- How many runs? What's the variance?
- Could something else explain it: leakage, look-ahead in time-ordered data, tuning on the test set, (AI) the model having seen the benchmark?
- Does the metric measure the claim? (Agent examples: retrieval recall is not answer correctness; tool-call success is not task success; an LLM judge's score is not ground truth.)
- If your cases are 500 variations of a few patterns, what does 100% mean?
- What does it cost per request or task, and how long does it take?

**Red flags**
- 100% anything
- Only self-defined metrics, or only an LLM judge with no human check
- One run; one dataset; one scenario
- Losing to a simple baseline and not reporting it

---

## 4. Engineering — what did you build, why these choices, what does it prove?

**Really asking:** is there engineering here, or framework glue? Were the technical choices made, or inherited from a tutorial? Would this project tell me you can work on a production system? See `engineering-signal.md` and `tech-selection.md`.

**Evidence ladder**
1. A notebook or script calling libraries / an API through a framework
2. A working app where most logic lives in the framework (or the prompt)
3. The builder wrote a non-trivial component themselves and can explain why (agent examples: a scheduler, a memory layer, a retrieval pipeline, an eval harness, a tool sandbox)
4. Plus engineering hygiene: tests, error handling, retries and timeouts, logging and tracing, config, a reproducible deploy
5. Plus production concerns measured: latency, cost, failure rate, behaviour under faults or load
6. Plus others build on it: users, contributors, a stable interface

**Tech-stack and selection questions** — every stack item and design decision is a claim:
- Why this framework / database / queue / language? What else did you consider, and why did it lose?
- What does this choice cost you: performance, complexity, money, lock-in?
- Explain it one level down: how does it actually work?
- When does it break or mislead, and what would you replace it with? At what scale would you switch?
- What would you choose differently if you started again?

**Probing questions**
- Which part is yours? Show me the hardest piece of code you wrote.
- What happens when a dependency fails / a request times out / the process crashes mid-task? (Agent: when the model returns malformed output?)
- How do you test it? (Agent: how do you test something non-deterministic?)
- How would you debug a bad result in production? What do your logs or traces show?
- What would have to change to serve 100 users instead of 1?

**Red flags**
- The stack list is longer than the list of things the builder can explain
- Heavy infrastructure (Kafka, Kubernetes, microservices) for a workload of a few requests a day, with no reason given
- Technologies kept on the resume after being replaced in the project
- No tests, no error handling, nothing logged
- Detection without prevention presented as safety (agent example: "we detect when the agent reads a secret" — after it has already read it)

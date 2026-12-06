# Question Types

Each type lists what it's good for, how to write it well, and the giveaways to avoid. The JSON schema for the checker script is at the end.

## Contents
1. Multiple choice (single answer)
2. Multiple select
3. True/False (with correction)
4. Fill in the blank
5. Matching
6. Ordering / sequencing
7. Short answer
8. Calculation / problem solving
9. Code tracing (predict the output)
10. Error spotting
11. Case study / scenario set
12. Essay / structured question
13. JSON schema for the checker

---

## 1. Multiple choice (single answer) — `mcq`
**Good for:** almost anything; the backbone of most midsems.
**Write it well:** four options (A–D) unless the student's exam uses five. All options the same kind of thing (all definitions, all numbers, all protocol names). Order numeric options from smallest to largest; otherwise spread the correct answer evenly across letters.
**Avoid:**
- the correct answer being the longest, most detailed or most hedged option ("usually", "in most cases")
- "All of the above" / "None of the above" as the answer. If used at all, use them as distractors only, rarely.
- absolute words ("always", "never", "only") appearing only in wrong options
- grammar cues (stem ends in "an" and only one option starts with a vowel)
- two options that mean the same thing (both must be wrong, so the student can rule them out)

## 2. Multiple select — `multi_select`
**Good for:** properties, characteristics, "which of these are examples of X".
**Write it well:** 5–6 options. Vary how many are correct from question to question (sometimes 2, sometimes 3, sometimes 4). Say "Select all that apply" and do **not** say how many.
**Avoid:** always having the same number of correct options; making every option correct; correct options that are all longer or more technical-sounding.

## 3. True/False — `true_false`
**Good for:** common misconceptions.
**Write it well:** each statement tests one idea. For FALSE statements, the answer key gives the corrected statement. If the student wants it harder, ask them to correct false statements as part of the question ("If false, correct it").
**Avoid:** a heavy true/false imbalance across the quiz (keep it roughly 40–60%); absolute words as an automatic "false" signal (write some true statements with "always" when it really is always); statements copied word for word from a slide (those are true by recognition).

## 4. Fill in the blank — `fill_blank`
**Good for:** key terms, values, names of steps.
**Write it well:** blank the important term, not a trivial word. Give enough context that exactly one answer fits. Answers should be one to three words or a number. Accept listed synonyms in the key.
**Avoid:** blanks where several answers are reasonable; sentences copied from the slide with one word removed (recognition, not understanding). Rephrase the sentence.

## 5. Matching — `matching`
**Good for:** terms to definitions, protocols to layers, functions to purposes.
**Write it well:** give more options on the right than items on the left (for example 5 items, 7 options), so the last match can't be found by elimination. Keep the right column homogeneous.
**Avoid:** equal list lengths; right-hand options whose grammar fits only one left item.

## 6. Ordering / sequencing — `ordering`
**Good for:** processes, algorithm steps, lifecycles, historical sequences.
**Write it well:** 4–7 steps, presented shuffled.
**Avoid:** presenting the items already in the correct order or obviously reversed; including steps the slides don't sequence clearly.

## 7. Short answer — `short_answer`
**Good for:** "explain", "distinguish between", "state two reasons".
**Write it well:** say how many points are wanted and the marks ("State two differences… (4 marks)"). The marking scheme lists acceptable points and marks for each.
**Avoid:** vague prompts like "Discuss X" with no scope.

## 8. Calculation / problem solving — `calculation`
**Good for:** any formula, algorithm or numeric example in the slides.
**Write it well:** new numbers, not the slide's worked example. If converted to MCQ, the distractors are the results of real mistakes (wrong formula, unit slip, off-by-one, forgetting a step), not random numbers. The marking scheme awards method marks as well as the final answer.
**Avoid:** numbers that make the answer guessable by estimation when the options are far apart.

## 9. Code tracing — `code_output`
**Good for:** programming courses (Java, Python, C, SQL, etc.).
**Write it well:** a short snippet (5–15 lines) using concepts from the slides; ask for the exact output, the value of a variable, or how many times a loop runs. Include one realistic trap (integer division, off-by-one in a loop, shadowed variable, mutation vs copy, operator precedence). Format code in a code block.
**Avoid:** code that doesn't compile or run unless the question is "what error occurs"; traps that rely on obscure trivia the course never covered.

## 10. Error spotting — `error_spotting`
**Good for:** code, proofs, worked calculations, diagrams described in text, definitions.
**Write it well:** present a short worked solution or code with one deliberate, realistic mistake. Ask the student to find it and correct it.
**Avoid:** several errors when the question implies one; errors that are mere typos.

## 11. Case study / scenario set — `case_study`
**Good for:** applying several concepts at once, like real structured exam questions.
**Write it well:** a short realistic scenario (a local business, a school system, a hospital, a mobile money service), followed by 2–4 sub-questions of increasing difficulty. Sub-questions can be any type above.
**Avoid:** scenarios where the answer doesn't really need the scenario. Sub-questions may say "the scenario above", since that is the question's own scenario, but never point to a scenario or example from the slides; write it out in full instead.

## 12. Essay / structured question — `essay`
**Good for:** finals and longer-answer sections.
**Write it well:** split into parts (a), (b), (c) with marks. The marking scheme lists expected points, marks per point, and what separates a strong answer from an average one.
**Avoid:** one-line essay prompts with no marks or structure.

---

## 13. JSON schema for the checker

Save the quiz as one JSON object with a `questions` list. Option and answer indexes start at 0 (0 = A, 1 = B, …).

```json
{
  "title": "CSM 281 Midsem Practice",
  "questions": [
    {"id": 1, "type": "mcq", "stem": "...", "options": ["...", "...", "...", "..."], "answer": 2, "slide": "5", "level": "apply"},
    {"id": 2, "type": "multi_select", "stem": "...", "options": ["...", "...", "...", "...", "..."], "answer": [0, 3], "slide": "7", "level": "understand"},
    {"id": 3, "type": "true_false", "stem": "...", "answer": false, "correction": "...", "slide": "9", "level": "recall"},
    {"id": 4, "type": "fill_blank", "stem": "The ____ layer handles routing.", "answer": "network", "accept": ["Layer 3"], "slide": "12", "level": "recall"},
    {"id": 5, "type": "matching", "left": ["...", "..."], "right": ["...", "...", "..."], "answer": {"0": 2, "1": 0}, "slide": "14", "level": "understand"},
    {"id": 6, "type": "ordering", "items": ["...", "...", "...", "..."], "answer": [2, 0, 3, 1], "slide": "16", "level": "understand"},
    {"id": 7, "type": "short_answer", "stem": "...", "answer": "...", "marks": 4, "marking_scheme": ["point (2)", "point (2)"], "slide": "18", "level": "analyse"},
    {"id": 8, "type": "calculation", "stem": "...", "answer": "...", "marks": 5, "marking_scheme": ["..."], "slide": "20", "level": "apply"},
    {"id": 9, "type": "code_output", "stem": "...", "code": "...", "answer": "...", "slide": "22", "level": "apply"},
    {"id": 10, "type": "error_spotting", "stem": "...", "answer": "...", "slide": "24", "level": "analyse"},
    {"id": 11, "type": "case_study", "stem": "scenario...", "parts": [ {"type": "mcq", "stem": "...", "options": ["..."], "answer": 1} ], "slide": "26", "level": "evaluate"},
    {"id": 12, "type": "essay", "stem": "...", "marks": 20, "marking_scheme": ["..."], "slide": "28", "level": "evaluate"}
  ]
}
```

`ordering.answer` lists item indexes in the correct order. `matching.answer` maps each left index to a right index. Sub-questions inside `case_study.parts` use the same fields and are checked too. An `mcq` that is a converted calculation may include `"numeric": true`, which tells the checker that options are ordered by size so letter balance doesn't apply to it.

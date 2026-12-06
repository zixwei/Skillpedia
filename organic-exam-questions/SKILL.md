---
name: organic-exam-questions
description: Turns lecture slides, notes or PDFs into realistic exam-style practice questions that read like a real lecturer set them, with no AI giveaways (longest-answer-is-right, obvious distractors, answers always B or C). Covers every common exam question type (MCQ, multiple select, true/false, fill-in, matching, ordering, short answer, calculation, code tracing, error spotting, case study, essay). Use this whenever a student uploads slides or notes and asks for questions, a quiz, practice test, mock exam, midsem or final prep, revision questions, or "test me on this", even if they don't say "organic" or name a question type.
---

# Organic Exam Questions

Students upload slides and ask for practice questions. The usual AI result is easy to game: the correct option is the longest and most careful one, the wrong options are silly, the answer is nearly always B or C, and every question starts "Which of the following best describes…". A student can score well without knowing the material, which gives false confidence before a real exam.

The goal here is questions that feel **organic**: like a lecturer who knows the course and knows where students go wrong wrote them. A student should only get them right by understanding the content.

## Workflow

### 1. Read the material properly
Read every slide or page before writing anything. Build a private map of:
- key concepts, definitions, processes, formulas, algorithms, code
- worked examples and the numbers in them
- what the lecturer emphasises (repeated ideas, "note", "important", bold text, summary slides)
- confusable pairs (two concepts students mix up). These are the best source of distractors.

Questions must come from the material. Don't test facts the slides never cover; if you add context to build a scenario, the knowledge needed to answer must still be in the slides.

### 2. Settle the settings
**Format: ask if the student didn't say.** Before writing any questions, check whether the student said how they want the quiz delivered. If they didn't, ask one short question and wait for the answer. If you have a tool for multiple-choice questions to the user, use it; otherwise ask in plain text with numbered options:

> How would you like your quiz?
> 1. **In the chat**: all questions, with the answer key at the end
> 2. **Quiz mode**: one question at a time here in the chat, marked as you go
> 3. **Interactive quiz page**: a clickable quiz with Next/Previous buttons and a score
> 4. **Printable PDF**: questions first, answer key on separate pages

Keep it to this one question. In the same message, you may add one line such as "You can also tell me how many questions and which types you want", but don't ask separate follow-ups about anything else. If the student already named a format ("quiz me", "make a PDF", "interactive"), don't ask; go straight ahead. If there's no reply to wait for (an automated or unattended run), use option 1.

For everything else, use what the student said. For anything not said, use these defaults rather than asking more questions:
- **Types:** the student is in charge of this. If they name types ("only MCQs", "just fill-in", "10 MCQs and 5 true/false", "no essays"), use exactly those types and counts, nothing else. Only when they don't say, use a mix across the types that suit the content (see `references/question-types.md`). Calculation questions only if the slides have formulas or numbers; code questions only if they have code. If they ask what types are available, list the 12 types in one short line each and let them pick.
- **Count:** 20 questions.
- **Difficulty:** about 25% recall, 50% apply/understand, 25% analyse/evaluate.
- **Format match:** if the student says what their exam looks like ("40 MCQs and 2 structured questions") or uploads a past paper, copy that format, wording style and difficulty. A past paper is the strongest signal of all; imitate it closely.

### 3. Write the questions
Read `references/question-types.md` before writing. It has the rules for each type, including the specific giveaways to avoid for that type.

Rules that apply to every type:
- **Every question stands on its own.** Write each question as it would appear on a printed exam paper. A student sitting the exam has no slides in front of them, and a real lecturer never points back to the course materials. So questions and options never mention the lecture, the slides, the notes, the lecturer, "the course", "in class", "as discussed", "according to the lecture", "the example from slide 12", or a slide example by its nickname ("the cow example", "the bank scenario we saw"). If a question needs the situation from a slide example, describe that situation fully inside the question, ideally with changed names and numbers. The test: someone who has never seen these slides, but knows the subject, should be able to read the question and know exactly what is being asked.

  | Don't write | Write instead |
  |---|---|
  | According to the lecture, what is cache memory? | What is the main purpose of cache memory? |
  | In the cow example from the slides, which attribute is the primary key? | A farm database stores each cow's tag number, breed, birth date and owner. Which attribute is the best primary key? |
  | What does the lecture say contradicts this claim? | A student claims that RAM keeps its data after the computer is switched off. What is wrong with this claim? |
  | Which of the slide's three causes of deadlock is missing below? | Three conditions for deadlock are listed below. Which necessary condition is missing? |

  Slide and page references belong only in the answer key, where they help the student revise.
- **Vary the stems.** Mix scenarios ("A cashier at a supermarket…"), "a student claims X; what is wrong?", direct questions, comparisons and "what happens if…". Avoid repeating "Which of the following…".
- **Use fresh examples.** Keep the slide's concept but change the numbers, names or situation, so the student must understand the idea rather than recognise a sentence. Use local, everyday settings where they fit.
- **Don't echo.** The correct answer should not reuse a distinctive word from the stem that no wrong option uses.
- **Distractors are believable.** Each wrong option should be a real misconception, a confusable concept from the same lecture, or a typical calculation slip, written in the same style, length and grammar as the correct option. If someone who half-studied might pick it, it's a good distractor.
- **One defensible answer.** For single-answer questions, an expert must agree there is exactly one correct option.

### 4. Check with the script
Save the quiz as JSON in the schema in `references/question-types.md` (end of file), then run:

```bash
python scripts/check_quiz.py quiz.json
```

It checks for questions that point back to the lecture or slides, answer-length giveaways, answer-letter balance, "all/none of the above" answers, word echo, true/false balance, multiple-select variety, matching and ordering traps, and missing marking schemes. Fix every ERROR and every WARNING you agree with, then run it again until it's clean. Shuffle the options of single-answer MCQs if the letter spread is off.

If code execution isn't available, go through the same checks by hand: for each MCQ, compare option lengths and confirm the correct letter isn't predictable across the quiz.

### 5. Present the quiz
Use the format the student chose in step 2.

| Student chose | Give them |
|---|---|
| In the chat | Chat reply, layout below |
| "Quiz me", "one at a time", "test me" | Quiz mode in chat (below) |
| "Interactive", "clickable", "an app", "practice page" | An interactive quiz page (below) |
| "PDF", "print", "Word", "document", "share with my group" | A printable file: questions first, answer key on separate pages at the end |

Chat layout:
1. A short header: course/topic, number of questions, types included, and a time suggestion (about 1 minute per MCQ, more for longer types).
2. The questions, numbered and grouped by section (Section A: Objective, Section B: Short answer, and so on), with **no answers shown**.
3. An **Answer key** at the end with, for each question: the answer, a one- or two-line explanation, the slide/page it came from, and for MCQs why the most tempting wrong option is wrong.
4. For short answer, calculation and essay questions: a marking scheme with marks per point.

If the student asks for **quiz mode**, give one question at a time, wait for their answer, mark it, explain briefly, then move to the next. At the end, give a score and list the topics they missed so they know what to revise.

For an **interactive quiz page**, build a single self-contained HTML page that:
- shows one question at a time with **Previous** and **Next** buttons and a "Question 3 of 20" progress bar
- lets the student pick or type an answer, then **Check** to reveal right/wrong with the explanation and slide reference
- handles each type properly: radio buttons for MCQ, checkboxes for multiple select, text boxes for fill-in, dropdowns for matching, up/down buttons for ordering, and a "Show model answer" button for open-ended types
- ends with a score, the list of questions missed, and the topics to revise, plus a **Retry missed questions** button
- works well on a phone screen

If the student answers open-ended questions in writing, mark them against the marking scheme and say which points earned or lost marks.

## Quality bar
Before presenting, ask: "Could a student who skimmed the slide titles get 70% on this?" If yes, the questions are too easy or too guessable. Make them depend on understanding.

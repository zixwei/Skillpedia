# Step 5: Glossary

The user's words are not the model's words. When a team says "the book", "a client" or "Falcon", the model fills in its own meaning and acts on it with confidence. A glossary gives the user's meaning instead.

## Find candidates

Collect words that a model would read differently from the user:

- Internal names: products, services, bots, machines, codenames, team names.
- Everyday words with a local meaning: "client" versus "customer", "release", "ready", "stop".
- Abbreviations and nicknames found in the instruction files, MOC.md, docs and recent commit messages.
- Words the user repeats in instructions as if everyone knows them.

General technical terms the model already knows stay out.

## Ask; never fill in

Send the candidates to the user in batches with your question tool. For each word ask two things: what it means here, and what the agent should do when it hears or uses it. Write down the user's answer in their words. A word the user skips stays out of the glossary; a definition you guessed is the same guessing, moved into a file.

Sometimes renaming beats defining. When a folder or file name misleads the model, propose a clearer name (the agent finds things by name), and rename only after the user agrees.

## Format

`glossary.md` at the root, linked from the root table ("meet a word you do not know → glossary.md"). It stays out of the always-loaded context; the agent opens it when it meets an unknown word. If two or three words matter on nearly every task, they can sit in the root file instead.

```markdown
# Glossary

| Word | Meaning here | What to do | Source |
|---|---|---|---|
| client | A company that pays us. People who buy in a client's shop are "shoppers" | Say "shopper" in anything a shopper sees | user, <date> |
```

The Source column records who confirmed the meaning and when, so a later reader can tell a confirmed definition from an old note.

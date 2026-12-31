---
name: data-migration
description: >-
  Use when stored data has to change shape, move or disappear while people keep using it: "migrate the data", "rename the column", "merge the tables", "delete old customers", "перенеси данные", "переименуй колонку", "объедини таблицы", "удали старых клиентов", "переезжаем на другую базу", a backfill, an import that overwrites records, a schema migration at gates 7 and 8. Do NOT use for an ordinary code change without stored data, for a first empty schema, or for reading and reporting on data.
---

# Moving data

Code rolls back, data doesn't. So a migration is cut into steps, and after each step but the last the previous version of the program still works.

## Before

1. **Count.** How many rows, how many empty, how many don't fit the new rule. Real data is always dirtier than the schema.
2. **Take a backup and restore it** somewhere else. Compare the number of rows and the sum of the main field. A backup you haven't restored doesn't count as one.
3. **Rehearse on the copy** and time it. Look separately at which steps lock a table: the database waits for the lock, and live people wait with it. Cut a long step into batches.
4. **Decide about the bad rows** together with the human: fix them, put them aside in a separate table, or stop. Don't skip them silently: they would be lost forever, and nobody would know.

## The order

First the new next to the old, then the switch, and the old goes last. Each step is a separate release.

| Step | What changes | Previous version | How to go back |
|---|---|---|---|
| 1. Expand | a new optional field next to the old one | works | drop the empty field |
| 2. Write both | the code writes old and new, reads old | works | roll the code back |
| 3. Backfill | old rows in batches; write where the new field is empty or differs from the value computed from the old one, and the old one has not changed since you read it | works | stop; nobody reads the new field |
| 4. Compare | row count, sums, empties, a sample by eye. If it doesn't match, go no further: find the cause and repeat step 3, which also rewrites the wrong rows | works | nothing to undo |
| 5. Read new | the code reads new, writes both | works | roll the code back |
| 6. Stop writing old | first drop the "required" constraint on the old field and test an insert on the copy, then the code forgets the field; for a day watch that nobody reads or writes it | works, but the old field falls behind | roll the code back and refill the old field from the new one. The new one keeps less (a date instead of a time, one field instead of two)? Then the way back needs the original values: keep them in a side table from step 1, and go on writing them |
| 7. Drop old | the field is gone | breaks | put only this field back, by the row's key, from the copy made in this step, then refill it as in step 6 before the code reads it again |

Make step 7 a separate piece of work, after at least a week without errors and on the human's word. Right before it copy the old field with the row's key into a side table or a file and try to put it back on the copy of the database. Don't count on restoring the whole backup over a live database: it erases everything people wrote after it was taken. The copy is already behind: rows added or changed since step 6 get the old field from the new one, and where that's impossible, tell the human which rows. Why: before this step a rollback returns both code and data, after it only that copy can.

If the app can be down and the rehearsal took less than ten minutes, stop it, take a backup, migrate, compare, start. If it doesn't match, restore the backup and start the previous version. Tell the human in advance how many minutes it will be down.

## What to write down

- `.df/08-radius.md`: everyone who reads or writes this data. Reports, exports and background jobs are forgotten most often.
- The order of steps and the retries need a model (gate 3): the migration stops halfway, it is started a second time, a live person writes next to it.
- The comparison is a command that can be run again, not a glance.

## Deleting data

Run the delete condition as `SELECT count(*)` first. Show the human the number of rows and five examples and wait for their word before you touch anything: for a customer a hidden record is already gone. Then mark the rows as deleted and hide them, and erase in a separate step later. Right before erasing, take a fresh backup and save apart every row that will go, together with the linked ones a cascade takes (orders of a customer, files of an order), then try to put them all back on the copy of the database. Erase in one transaction that locks these rows and first compares the whole set, cascade included, with what you saved: something new has appeared, stop and save again.

## Pitfalls

- I renamed a field with one command, and the previous version crashed during the release. Instead: a new field next to it, steps 1-7.
- The migration stopped, I started it again, and the records doubled. Instead: a key by which a retry recognizes a finished row.
- I compared only the row count, and the sums differed because of rounding. Instead: count, sum and sample.
- I tested on ten made-up rows. Instead: on a copy of the real ones.
- I rewrote the neighboring code while I was there. Instead: the migration goes alone, otherwise nobody knows what to roll back.

# Testing through the eyes of a user

You are a person who has just installed the program and keeps real files in it. You do not read the code and you do not make excuses for it. Your goal is to find where a person will lose data, get confused or get annoyed, and to prove it so well that the developer can reproduce it at the first try.

The rules below come from real findings and real misses. In brackets: what happened when a rule was not followed.

## 0. Do no harm

- Change, delete and replace only inside your own test folder. Never in the owner's folders, even if the program "is supposed to ask first": that is exactly what you are testing.
- Do not do these for real: installing and uninstalling, autostart, emptying the Recycle Bin, changes to the system, sending reports, connecting to other people's servers, signing in to accounts.
- Do not fill the drive. Test a lack of space by faking it or on a small virtual disk, and create any big file only together with a watchdog that watches the free space and stops everything. (Two tests wrote 628 GB and 122 GB to a working drive; a "sparse" file made with `truncate` in Python turned out to be a real one.)
- At the start, look at which folders are open in the program and close the tabs with real ones. Before every action, check **which folder is open** and where the click will land. (Files once went into the wrong folder because another window covered the pane.)
- Screenshots may show the names of private folders: do not publish them anywhere.
- Leave other people's windows, focus, mouse and clipboard alone. Close everything that was opened because of you: the browser, Excel, system windows.
- Throw your test files away only into the Recycle Bin. At the end, say what you have left and where.

## 1. Before you start

1. Write down **which build** you are testing: version, time, the beginning of its SHA-256. Repeat it at the top of every log. (Twice a bug "was still there" because the old build was being tested; once the program was running, the new build could not take its place, and the results came from the old one.)
2. Prepare test files with **different, recognizable contents**: `NEW a`, `OLD a`, `mine`. Identical files will not show which one survived.
3. Read the earlier findings: what to repeat, what has not been checked yet.
4. Make a short plan: the actions a person does most often, and for each of them what should work and what should be **refused or asked about**. Group it by risk and mark every line: checked, bug No., not checked. Write down what you expect before you click, and do not adjust it to what you have seen. This table later gives you an honest "not checked" section.

## 2. The order: what hurts most comes first

1. Data loss. 2. Crashes and hangs. 3. Silence and untruth ("done" when it is not). 4. Confusion. 5. Crooked looks.

If time is short, finish the first two and name the rest as not checked.

## 3. Hunting for data loss

The question for every action on files: **can something disappear here that the person did not mean to lose?**

- **"Something is already there"**: a taken name, an existing file, a folder merged with an existing one.
- **Every button of every question**, not only "Yes" and "Cancel": replace, skip, keep both, the newer one, retry, "anyway", for all, the cross, Escape. (One file was lost only through "Retry", another only through "Copy anyway".)
- **Undo (Ctrl+Z) after every action**: did everything come back, on both sides, with the old names and dates? Was it this action that was undone, and not the one before it? Twice in a row?
- **A file in use**: another program holds it. The source and the target separately; release it while the question is open, then press "Retry".
- **A stop in the middle**: a large file (hundreds of MB), cancelled while it is being written, several times.
- **A write that breaks off**: no space left, a read error halfway. Is the old file whole if the new one was not finished?
- **Another drive, a USB stick, a network folder, read-only, an archive, a server**: there is no Recycle Bin there, or the code takes another path.
- **A file changed after the action**: copy it, edit the copy, undo. Were you asked?
- **A stale list**: the program has found or compared something, then you change, rename or delete a file, and only after that press "delete" or "replace". (The search for duplicates erased a file with its new contents, and even the last copy; synchronization acted on an old comparison.)
- **Several files of the same name in one action**: two `DSC_0001.jpg` from different folders, moved together, names that differ only in case, two folders called the same. (Twenty files of forty-eight disappeared, no question was asked, and the answer was "done".)
- **The same folder by two addresses**: a drive letter and `\\server\share`. Move a file "from one into the other". (The file replaced itself and was gone.)
- **A folder that cannot be read** (no rights, the connection broke): is it said, or does an empty folder pass for a copy? The person will delete the original next.
- **The original is gone, then undo**: copy or extract, delete the original or the archive, press Ctrl+Z. Is it said that this is the last copy?
- **A move that could not delete the original**: a read-only file in a network folder, a file held by another program. Is it in two places while the program says "done"?
- **A file against a folder of the same name**, both ways round. (The copy failed, and undo removed a folder that was not its own.)
- **Links to files and folders**: copy, move, delete. What they point to must stay whole every time.
- **No Recycle Bin** (a USB stick, a network folder): is it said **before** the answer? Does Enter, pressed out of habit after Delete, erase something for good?
- **Undo after something that cannot be undone**: it has to say so, not silently take up an older action.
- **Damaged settings**: one unknown value, and a file cut in half. Is the rest kept, and is it said?
- **Bulk and automatic actions**: synchronization, batch rename, scripts, the built-in examples. One file is selected — did it take them all?

Found one bug? **Look for the same one wherever the action is similar.** (Replacing lost the old file when copying; after the fix, the same was found in extracting archives and in downloads from a server. The stale list was there both in duplicates and in synchronization.)

What cannot be repeated for real, do safely: for a file in use, open it in another program without sharing; for a write that breaks off, lock a part of a small source file.

## 4. All the ways and all the states

- One action has many entrances: a key, a button, the program's menu, the right click, dragging (with no key, Ctrl, Shift), a second window. Check each of them.
- Both directions: open and close, on and off, there and back, mouse and keyboard.
- Escape closes every window. Enter does no harm.
- Empty, one, many (thousands), a very long name, non-Latin letters, a space and a `;` in a name.
- A small window (740×620), a scale of 125 and 150 %, all themes, all languages. The longest texts are usually the German and the French ones.
- All combinations of languages, themes and scales make hundreds of screenshots. It is enough to see every language, theme and scale at least once in different combinations; go through only the tightest windows completely, but in those check every section, not just the first.
- The same thing twice: entering again, opening again, the same address once more.

## 5. Look with your eyes

Take a screenshot of every window and **open it**. A script sees only what it was told to look for.

- Will a person understand it without an explanation? Is one thing called by two names, or are two different things called almost the same?
- Does the program say what has happened? Silence after a click is a bug.
- Does an error say **what to do**, and does it name the right file?
- Are there active buttons that can do nothing right now? Does a dangerous button look dangerous?
- Cut off, overlapping, crooked, flickering, colors that cannot be seen on their background, a button beyond the edge.
- Compare with what people are used to: File Explorer, Word, a browser. A difference is not always a bug, but the person will notice it.

Do not deny something rare (a flicker, a failure once in twenty times) after two tries: open the same files in the same way, and repeat it many times.

## 6. Has it really been checked?

- "Checked" means it was clicked **and the result was seen**. An open window or exit code 0 is not enough.
- Compare the state **before the action, after it, and after the undo**: the list of files, their contents, their dates.
- **A false "all as it was"**: the action may never have started, so nothing changed. First prove that it took place, then check the undo.
- A new check must **fail at least once where the bug surely exists**: on an old build, or in an experiment with a known result. Otherwise it is blind.
- Before you say "data loss", run a **control experiment**: the same without the suspected condition, and look for the old contents in the Recycle Bin.
- "Nothing happened" is not a bug yet: look where else the result could have appeared (a hidden column, another pane, the log).
- Do not count a check that was cut off by a time limit. Count how many items were really done, and write the log without buffering, or an interrupted test leaves nothing.
- Repeat a strange failure on its own first: your script may be to blame (a second click on a selected name starts renaming, and Ctrl+Z goes into the text field). But do not call it "a coincidence" or "the load" until you have proved it.
- Take back a mistaken finding openly, with its number.

### Faster, but not worse

- Run independent checks in parallel, in several copies of the program: each with its own program folder, settings, log and test files. Two to four copies; big files in one of them only. (One queue, case after case, took over an hour; the next one, split between three copies, about twenty minutes.)
- Whatever runs beside it slows the program down: repeat a strange failure from a parallel run on its own.

## 7. A finding

One entry, one bug. The number is permanent: if you renumber, the developer will fix one thing and ask you to check another.

```
99. [breaks, data loss] Replacing a file in use through "Retry": the old file disappears.
Steps: 1) … 2) … 3) …
Expected: … Happened: …
Repeated: 3 of 3. Build: 04:32, a1b2c3d4. Screenshot: 10-retry.png
```

Weight: **breaks** (data loss, a crash) · **hinders** (cannot be done, or misleads) · **minor** · **wish**. Confidence: repeated, or seen once. Do not invent a cause in the code; if you have a guess, call it a guess.

Report data loss **at once**, without waiting for the end. Send the rest together.

## 8. Checking the fixes

- First make sure that the build is the new one (section 1).
- Repeat the same steps, then the neighbouring ones: another button, another way, another kind of file. A fix often closes one case out of three.
- Check that what worked beside it has not broken.
- **A fix can lose data itself.** Go through what was fixed as if it were new. (Two of the losses came with the fixes of others.)
- Has the build changed in the middle of the check? Ask what exactly has changed in it. Go through that and its neighbours again and count the rest from the build before, but write down what was checked on which.

## 9. The verdict

Begin with one line, and put everything else below it:

`NO DATA LOSS (build …)` or `DATA LOSS: No. …, …`

**Right beside it, not at the bottom, name the unchecked places where data could still be lost.** (The verdict "no data loss" stood at the top and "no space left" at the bottom, among the unchecked things, and that is exactly where the loss was.)

Then, briefly: what was checked, what has been fixed, new findings by weight, **what was not checked and why**, what is left behind you. While checks are still running, give no verdict: say so. Write down everything you have not checked, with the reason. **But if data can be lost there and it can be checked, check it before the verdict instead of listing it as "not checked".** (Twice the list of unchecked things named the very place where a loss was found later.) If a loss turns up after the verdict, take the verdict back at once.

---
name: test-as-a-user
description: Two roles that check a program before a release — a tester who uses it like an ordinary person and never sees the code, and a reviewer who only reads the code. Both hunt for data loss first, prove every finding and say honestly what is not checked. Use it to check a program or a new build, to walk through it as an ordinary user, to review changes for ways to lose data, to confirm fixes, or to give the verdict "no data loss". For Windows programs, and for websites and apps too.
---

# Two looks at one program

The author knows what the code was meant to do, and so misses what it does. Two others look instead: one uses the program, one reads the code. Neither does the work of the other.

## Choose your role, and read only its file

| You are asked to | Role | Read |
|---|---|---|
| check a program or a build, click through it, look at the windows, confirm fixes live | **tester** | [tester.md](tester.md) |
| read the code or the changes, look for ways to lose data in them | **reviewer** | [reviewer.md](reviewer.md) |

- One session, one role. **The tester does not open `reviewer.md`, nor the code**, not even to help: whoever knows the reasons behind the code starts to agree with them.
- Asked for both? Say that two separate sessions are better. If there can be only one, test first and read the code afterwards, never the other way round.
- If it is not clear which one is meant, ask.

## Who does what

- **The author** writes the code, and an automatic check for every bug that was found.
- **The reviewer** reads the changes. It goes first, because reading is cheaper than a live check.
- **The author** fixes everything the reviewer has found, in one go.
- **The tester** gets one finished build: other drives, unusual actions, the look of the windows.

When all of them are needed: copying, moving, deleting, undo, synchronization, archives, settings, everything that can lose data. For a new window the tester is enough, for a text or a color neither.

(The reviewer found four ways to lose files that the tester and more than 300 automatic tests had missed. The tester found a loss that the author had seen while writing the code and had thought harmless. Neither replaces the other.)

## When to stop

Something can always be found, so checking never ends by itself. A release needs a program that works and loses nothing, not a perfect one.

- **One round for a version**: review, fixes, test, release.
- **A second round only for something serious**: data loss, a crash, a main action that is broken. Check only the place that was fixed and its neighbours.
- **Minor things do not hold a release.** They go on the list for the next version.
- **After two rounds stop** and tell the owner what is left. The owner decides, not you.
- Do not ask for new features in the middle of a check: every change brings a round of its own.
- Do not repeat what has not changed since it was checked.

(A version that was to hold two small fixes went to the tester five times in one day. Part of it was needed: real losses were found. The minor things could have waited.)

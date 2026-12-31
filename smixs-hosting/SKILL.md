---
name: hosting
description: >-
  Use when somebody has to decide where an app will live, what it will cost and how to get it back after a failure: "where do I host this", "which server", "Vercel or my own server", "how much will it cost", "где это хостить", "какой сервер взять", "сколько будет стоить", "куда выложить бота", choosing a region, a spend cap, backups, a rollback rehearsal, or filling in DEPLOY.md at gate 4. Do NOT use for watching numbers after a release (post-release), for storing keys (secrets) or for writing the app code itself.
---

# Where it lives

Choose the place before the product code. Why: moving a finished app takes days and moving an empty one takes minutes; and half of a solo developer's outages aren't bugs but a server that was taken away, not paid for, or could not be opened at night.

The result is one file, `DEPLOY.md`, and an empty app that already answers at the chosen place. The header format is in the `df-router` skill, `references/gates.md`, section 4.

## 1. Learn from the human

Ask only what the code and earlier answers don't tell you, in one message, with your recommendation:

1. Who uses it and from where: only them, a team, people in one country, the whole world?
2. Whose data is inside: their own, other people's personal data, medical data, money, a client's data?
3. How much a month is fine, and at what amount should it stop?
4. What happens if it is down for an hour at night: nothing or a loss? Who fixes it?
5. Where do they already have an account and a card that is accepted there?

Don't decide any of this for the human: it's their money.

## 2. Choose

Go from the top and take the first row that fits.

| What we build | By default | When it doesn't fit |
|---|---|---|
| the data must stay in the country or with the client | a local provider or the client's hardware | go on down the table, but inside the country |
| for yourself, on your own computer | this computer, a service that starts by itself | others need it, or it's needed at night |
| pages without a server | Cloudflare Pages or another static host | you need your own server in a closed network |
| a site with a database | an app platform and a managed database | you need long jobs, your own process, a closed network |
| a bot, scheduled jobs | a small always-on server with a service that restarts itself | the bot only answers a webhook: a function on a platform is enough |
| an AI agent, jobs that run for hours | an always-on server, a service, a log, resuming from where it stopped | you need cores for an hour: a machine billed by the hour that stops itself |
| a GPU is needed | an external model API | the data can't leave, or it's your own model: hourly rent that stops itself |

Prices and limits with dates and links: [prices.md](references/prices.md). Open the provider's page and compare: prices change every month, and `DEPLOY.md` needs today's price. Don't retell a data residency law from memory: it changes, and an old version leads to the wrong place. Open the primary source, write down the date and pass it to a lawyer.

Write down the rejected options with the price and the reason. In half a year someone will ask "why not there", and the answer shouldn't depend on memory.

## 3. Make sure the place won't let you down

| Question | Why ask |
|---|---|
| Can the machine be taken away? | cheap preemptible servers vanish without asking: never keep the only copy of data, keys or the rollback point there |
| Is the backup somewhere else? | a backup on the same server dies with it |
| Has the backup been restored? | an untested backup is a hope, not a backup |
| What switches itself off? | a forgotten hourly machine eats the month's budget over a weekend |
| Is the spend cap on at the provider? | a line in a file stops nobody, and an alert only warns. Look for a hard limit or prepayment. If the provider has neither, build your own shutoff at a set amount |
| Can you get in if this laptop is stolen? | you need two places to log in from |
| Is the account limit higher than you need? | a new account may not get enough cores, and a request takes days |
| What will eat the disk? | logs, builds and backups grow until the server stops: delete logs older than 30 days, keep at least the last three tested backups |

## 4. Bring up the empty app

1. Put a deploy command and a rollback command into `deploy/`. One command each, no manual steps: at night a manual step gets forgotten.
2. The empty app answers at `/health` and shows the version from `DF_VERSION`. Without a version you can't tell a new release from an old one that still answers.
3. Deploy it with the command from step 1 and request `/health`, from outside the server if people use it from outside: from inside even things closed to people work.
4. Rehearse the rollback and, if there is data, restoring the backup: `.df/df run rollback -- ...`, `.df/df run restore -- ...`. Restore into a separate place and compare the row count, the sum of the main field and five rows by eye. If they don't match, treat it as having no backup and don't move on to the code.

An external server, a domain, a paid plan: only after the human's direct "yes" to that amount. Until then bring it up on this computer.

## Pitfalls

- I took the platform I know well and didn't ask whether the human's card is accepted there. Instead: question 5 of the first step before comparing prices.
- I wrote a price from memory. Instead: open the page and put the date.
- I checked `/health` and saw "ok" from the previous version. Instead: look for `DF_VERSION` in the answer.
- I wrote "rollback: return the previous commit" and never tried it. Instead: a command, a run, the seconds it took.
- I offered a queue, containers and two servers for a bot with five users. Instead: the first row that fits.

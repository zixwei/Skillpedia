---
name: secrets
description: >-
  Keeps keys and passwords out of the code, and limits the damage when one leaks. Use when an app needs a key, token, password or certificate, or one has leaked: "where do I put the key", "add the bot token", "connect the API", "I pushed a password", "куда положить ключ", "добавь токен бота", "подключи API", "я случайно запушил пароль", a .env file, a commit refused because of a secret, rotating keys, giving a server access to a database. Do NOT use for choosing a server (hosting), for a code audit of vulnerabilities (security-review) or for building user login.
---

# Keys and passwords

A key lives in one place, and the code knows only its name. Why: deleting the line doesn't remove the key from the git history, and other people's programs find it in an open repository within minutes.

## Put the key in place

1. The human types the value in person, in a terminal or in the platform's settings. Don't ask them to send it in the chat: the conversation is stored, and a model may repeat it in a log.
2. The code reads an environment variable and refuses to start without it, naming the variable in the error. A silent empty string comes back at night as a strange error somewhere else.
3. Only `.env.example` goes into the repository, with names and empty values. Add `.env` to `.gitignore` before the file appears.
4. Only the owner can read the file with keys: `chmod 600`.
5. Write into `DEPLOY.md`: the name of the key, where it lies, who owns it, how to replace it. Never the value.

| Where it runs | Where to keep it |
|---|---|
| this computer | the system keychain, or `.env` outside git |
| a platform (Cloudflare, Vercel, Render) | its secrets section |
| your own server | a file with mode 600 that the service reads (`EnvironmentFile` in systemd) |
| checks on GitHub | the repository's `secrets`; don't give them to branches from forks |

A separate key for each place, with the narrowest rights. If one leaks, you replace one, and you can see where it leaked from.

## Check that nothing leaks

- Start the app with a made-up key `CHECK-LEAK-123` and look for that word in the log, the answers and the pages: `grep -rl CHECK-LEAK-123 logs`. Don't put the real key into the search command, or it will end up in the log. The usual leaks are the error log and an address with the key inside.
- A key that reached the browser is public. Let your server make the request instead.
- The factory looks for keys in the code before a commit. It doesn't check notes or emails: never write a key there.
- If it found something that only looks like a key, show the human all of them at once. Their words "not a secret" (or «это не секрет») clear them together. Then run `.df/df accept` with exactly the words they wrote: `"not a secret"` or `"это не секрет"`.

## A key has leaked

The order matters: close the door first, clean up the traces later.

1. Tell the human at once: which key, where it was seen, what can be done with it.
2. They issue a new key at the provider and revoke the old one. Deleting the line from the code isn't enough, it stays in the history.
3. Replace the key where it's needed and check that the app is alive.
4. Look into the provider's log: was the old key used after the leak?
5. The history can be rewritten, but that changes everyone's copies, and a revoked key is already harmless. Do it only on the human's word.
6. Close the cause: why didn't a check catch it?

## Pitfalls

- I printed the key with `env` or `cat .env` to "check it". Instead: check that the variable isn't empty, `test -n "$BOT_TOKEN"`.
- I passed the key as a command argument. It shows in the process list and in the shell history. Instead: an environment variable or a file.
- I set a fallback value "for development", and it went to the server. Instead: no key, no start.
- I removed the key with a new commit and relaxed. Instead: revoke it.

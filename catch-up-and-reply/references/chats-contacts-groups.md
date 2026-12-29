# Chats, contacts and groups

Use typed tools for labels, contacts, groups and chat state. Prefer batch operations
where supported. Resolve affected objects and report partial failures. Confirm
outward or destructive actions whose exact effects the user has not authorized,
including forwarding, deleting, membership changes, and leaving groups.

Use `contact_get` before deciding what is already known. Enrich stable facts only
when the user asks to retain them; do not save facts merely because they appeared
in a message.

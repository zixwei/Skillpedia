# Posts and files

## Attachments

Use `media_download(message_id, delivery?)` for media on a message. By default
it returns the file inline as image, audio or file content, up to 10 MB. Use
`delivery: "url"` only when the host can't read inline files or the file is
larger: it returns a private link that expires after ten minutes, up to 25 MB.
Fetch links promptly; never ask for a server file path.

## WhatsApp status

`status_post(text?, media_file | media_url | media_id, contact_ids?)` posts a
status (the 24-hour story) from the user's account now: text, or an image or
video with `text` as the caption. All saved contacts see it unless
`contact_ids` names who should. Confirm the content and who will see it first.
A large audience takes about 20 seconds per 1,000 contacts and has no receipt:
never retry a slow or timed-out call, because a retry posts it again. A status
at a later time is scheduled in Perisclaw itself.

## WhatsApp channels

`channel_post` posts now to a channel the user owns or admins: text, or an image
or video with `text` as the caption. Confirm the content and the channel first. It
has no receipt either, so do not retry an ambiguous call.

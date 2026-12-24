---
name: cloud-ops-storage
description: Manage S3-compatible object storage on a cloud provider through MCP - buckets, ACLs and bucket policies, CORS, lifecycle, versioning, object lock, replication, static websites, custom domains, CDN acceleration, access keys. Follows the cloud-ops rules; provider details in providers/.
---

> 边界:只限自有云账号, 真实云资源变更须用户当次同意, 凭证只走密钥库。
# Cloud ops: object storage

Follow the `cloud-ops` skill. Then read `providers/<provider>.md` here.

## Exposure
- Public ACLs, policies with a wildcard principal, static website hosting and public download pages make data readable by anyone. Show exactly what becomes public and confirm. Default to private plus signed URLs.

## Configuration that replaces
- CORS rules, tags and often policies are replaced as a whole: fetch the current value, merge, show old vs new.
- Lifecycle expiration deletes objects: state prefix, age and an estimate of affected objects; create the rule inactive first where possible.

## Protection
- Turn on versioning before risky changes.
- Object lock cannot be undone and blocks deletes for the retention period: confirm the duration explicitly.
- Replication that propagates deletes, or a forced sync, can overwrite or remove data at the destination.

## Credentials
- Regenerating access keys breaks every client using them: separate approval, and list known clients first.
- Keep access keys in a secret store, never in repository files.

## Object-level work
- For copying, syncing or listing objects, use an S3 client (`rclone`, `aws s3 --endpoint-url ...`) with credentials from a secret store; take the endpoint for the bucket's region from the provider, do not guess it.

## Irreversible, separate approval each
Bucket delete, purging incomplete uploads, CDN cache purge, enabling multi-zone or object lock.

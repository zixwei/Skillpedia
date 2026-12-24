---
name: cloud-ops-compute
description: Manage cloud servers (VMs) on a cloud provider through MCP - regions, plans/flavors, images, server create/resize/power, private networks, volumes, security groups, SSH keys. Follows the cloud-ops rules; provider details in providers/.
---

> 边界:只限自有云账号, 真实云资源变更须用户当次同意, 凭证只走密钥库。
# Cloud ops: compute

Follow the `cloud-ops` skill. Then read `providers/<provider>.md` here.

## Create a server
- Resolve in order: region → available options → plan/flavor → image → SSH key → security group / network. Never invent ids.
- Prefer SSH keys over passwords. Cloud-init/user-data must not contain secrets.
- Show the full argument set and the plan's price before creating; poll until the server is running.

## Change a server
- Reboot, power off and resize interrupt service: state the expected downtime and confirm the server's name and id back to the user.
- Assume disks cannot shrink unless the provider documents otherwise.
- Volumes: unmount inside the guest before detaching, or data may be corrupted.

## Security groups
- Read current rules first. Do not open SSH, RDP or database ports to `0.0.0.0/0` or `::/0` unless explicitly asked; suggest a CIDR.
- A server must keep at least one security group that still allows the user's own access.

## After creation
- Work on the new host itself is remote production work: read-only first, approval for each change.

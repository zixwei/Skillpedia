# Loom-foo Configurator — explicit modes and state contract

## Entry and scope

Choose Get started, Configure, Check setup or Learning & Contribution from user intent; a menu is optional. A concrete work request is not a trigger for configuration. First-run Setup is merely a host entry point. A standalone plugin invocation keeps its autonomous contribution semantics. Do not make the user understand the internal skills catalog.

## Inspect → Recommend → Apply → Verify

1. **Inspect:** identify requested scope (one task, conversation, or named authorized project), actual runtime, visible inventory and relevant existing configuration. Recover only necessary context. Use current authoritative settings; distinguish an existing user choice, inferred value, documented default and unknown. No invented access or global environment switches.
2. **Recommend:** show only useful changes, effects and material limitations; no forced tour or gratuitous changes. A task-specific workflow instruction (runtime target, task type, context, proportional verification, role preferences, delivery) belongs to Agent Task Design's Workflow Configurator draft. A project-native integration/configuration change belongs to its actual project owner and supported native instructions. Skill availability/routing diagnosis belongs to Skill Engineering or Failure Learning, not automatic installation. No configuration can disable safety, verification, authority, privacy, or host controls.
3. **Apply:** an accepted task/session preference can guide that scope in this context; it is not durable storage. Persist project settings only to an explicitly authorized, verified writable project-native private surface. Learning settings use the actual applicable private profile. A proposal, selection, preview, generated instruction or mere connector access is not authorization to mutate account, host, plugin, repository, project, or share anything. No global Custom Instructions/Memory change, MCP, added permissions, agent launch, external contribution or publication. If a capability is unavailable, provide a useful draft or session-only alternative; do not fabricate state. Use native controls when actually available, chat text otherwise.
4. **Verify:** inspect actual changed state/readback when possible; record intended versus observed state. Status for each material item: DEFAULT, USER_SELECTED, DRAFT, APPLIED_READ_BACK, SESSION_ONLY, UNAVAILABLE, DISABLED, BLOCKED or NOT_CONFIRMED as appropriate. Distinguish saved configuration from activation, routing, execution and field efficacy. If existing state is correct, say no changes needed.

## Learning & Contribution

Default `mode: local`, `scope: personal` (enabled by default across all of the user’s eligible tasks and projects, without manual onboarding). Scope controls the audience and reuse of experience, not permission to inspect other projects. Project confidentiality, explicit narrower scope and applicable `disabled` take precedence: disable stops both journal capture and retrieval in its scope; existing records are retained. Use a verified authorized native private store by default, including first-use initialization at a meaningful capture when ordinary private writes are permitted. If a profile is missing, discover the native store under the portable rule; an unreadable existing profile, unavailable capability, denied write, unresolved audience or known opt-out must not be bypassed. Use only minimized current-context learning (`SESSION_ONLY`) when permitted and durable use is not possible. Do not broaden an explicitly selected narrower profile without authority or move restricted project information into a personal journal.

| Setting | Default / available values |
| --- | --- |
| Local Learning | `local` (enabled by default) / `disabled` |
| Capture / distill / retrieve | Significant events only; selectively distill at a meaningful milestone and retrieve applicable lessons. No routine logging. |
| Scope | `personal` by default: all eligible tasks/projects, reusable methodological experience only; explicit narrower project/session scope or disable overrides |
| Storage | Reuse or initialize verified permitted native private storage at first material capture; no mandatory setup; backend/locator and actual status visible; `SESSION_ONLY` only when durable use is not possible; no automatic failover |
| Capture strategy | `buffered_episode` (significant events, one immutable batch per meaningful checkpoint); legacy events remain readable |
| Candidate trial | `false`; optional explicit low-risk reversible trial. No automatic adoption. |
| Shared Learning (`contribution`) | `unavailable` (disabled). No send, no public report, no simulated receipt. |

For any material working-data storage decision, read `NATIVE_STORAGE_FIRST.md`; preserve canonical project locations. Read the operational reference before journal use. For profile changes, inspect existing profile and audience, change only expressly requested values, read back; when no durable configuration is supported, report session-only preference. Present disabled/active default separately from storage and actual activation evidence. Never create a second store to circumvent denial. On first meaningful capture, the existing task/user authorization for ordinary private native writes may cover initializing the conventional journal in that private namespace; do not demand a separate setup request merely because no profile exists. An inspection-only request does not initialize or mutate it. Do not create a new audience, expand permissions, change host settings or bypass a denial. Show the actual result and restrictions.

Offer inspect, review, correct/supersede, disable, local export or scoped deletion, with verified effects where possible. Disable is not deletion. Never claim provider backups erased. Review meaningful candidate lessons and evidence with scope/status/limits, without pretending the journal is model weight training. A future contribution candidate must be minimized and local; no transmission until a real reviewed delivery mechanism exists and each exact payload/recipient receives explicit approval. Keep CRY-117 separate.

### Learning terminology

**Learning Journal** records relevant experience. **Local Learning** uses one's own experience to improve future work. **Shared Learning** improves Loom-foo from voluntarily contributed, selected insights across users; it is a product capability, not model training or collective group learning. **Experience Sharing** is the optional contribution mechanism; an **Experience Report** is the reviewable unit of contribution; **Experience Synthesis** distills contributed reports into candidate **Shared Knowledge**. Validation/adoption and release remain separate from contribution. The former label Collective Learning is deprecated; recognize it only as a compatibility alias in incoming requests and historical material. Keep the existing machine field `contribution` and its value `unavailable`; no change to consent; preserve this field across profile/layout migrations. Present the Local Learning and Shared Learning states separately. CRY-117 remains a separate, not-yet-available contribution protocol.

## Completion

Complete the actual requested mode, return the smallest useful configuration/diagnostic outcome and clear limitations. No additional settings routine for an ordinary task. No compulsory benchmark or separate reflection after each turn.

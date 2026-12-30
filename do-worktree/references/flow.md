# Flow

```mermaid
stateDiagram-v2
    [*] --> ResolveOwnerAndRegistrations
    ResolveOwnerAndRegistrations --> ReuseOwnedCheckout: exact task ownership matches
    ResolveOwnerAndRegistrations --> QualifyOwner: new checkout needed
    QualifyOwner --> RepairSameOwner: authorized repair needed
    RepairSameOwner --> QualifyOwner: repair changes evidence
    QualifyOwner --> ReportBlocked: no qualified owner or unresolved refusal
    QualifyOwner --> ChooseLifecycle: healthy owner and verified base
    ChooseLifecycle --> CreateEnrolledWorktree: required, requested, or qualified finish route
    ChooseLifecycle --> CreateWithWrapper: ordinary permitted or repo-native lifecycle
    CreateEnrolledWorktree --> VerifyCheckoutAndDependencies: enrollment recorded
    CreateEnrolledWorktree --> ReportBlocked: creation or enrollment refuses
    CreateWithWrapper --> VerifyCheckoutAndDependencies
    CreateWithWrapper --> ReportBlocked: wrapper refuses
    ReuseOwnedCheckout --> VerifyCheckoutAndDependencies
    VerifyCheckoutAndDependencies --> DoTask: qualified or code-only work
    VerifyCheckoutAndDependencies --> ReportBlocked: required execution unavailable
    DoTask --> ReportRetained: report-only, missing authorization, or qualification
    DoTask --> RecordFinish: enrolled, PR complete, authorized, and qualified
    DoTask --> CancelOwner: superseded or cancelled without matching PR
    CancelOwner --> NativeCloseout: authorized and qualified finalized route
    CancelOwner --> ReportRetained: native closeout unavailable or blocker
    RecordFinish --> SignOffOwner: older helper requires explicit release
    RecordFinish --> EvaluateRelease: completion includes release
    SignOffOwner --> EvaluateRelease: supported explicit release
    EvaluateRelease --> ReportRetained: pending proof, owners, pins, or guard
    EvaluateRelease --> ReportRemoved: qualified native removal verified
    EvaluateRelease --> ReportUnknown: incomplete removal or missing readback
    EvaluateRelease --> NativeCloseout: authorized published-ready manual route
    DoTask --> RecoverCreationLock: unenrolled creation lock with approval and proof
    RecoverCreationLock --> ReportRemoved: recovery and non-force removal verified
    RecoverCreationLock --> ReportRetained: unsafe lock or refusal
    RecoverCreationLock --> ReportUnknown: incomplete removal
    DoTask --> NativeCloseout: ordinary, repo-native, or authorized finalized task
    NativeCloseout --> ReportCheckout: native admission and ownership checks pass
    NativeCloseout --> ReportRetained: concrete native admission blocker
    NativeCloseout --> ReportUnknown: incomplete removal or missing readback
    ReportBlocked --> [*]
    ReportRetained --> [*]
    ReportCheckout --> [*]
    ReportRemoved --> [*]
    ReportUnknown --> [*]
```

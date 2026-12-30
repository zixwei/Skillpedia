# Decision paths

```mermaid
stateDiagram-v2
    [*] --> Rank
    Rank --> Report: Audit or no eligible evidence
    Rank --> Trace: Selected case
    Trace --> Report: Product defect outside scope or unavailable host
    Trace --> Probe: Isolated reproduction
    Probe --> Restore: Fault observed, ineffective or interrupted
    Restore --> Blocked: Cannot verify restoration
    Restore --> Report: Already protected or inconclusive
    Restore --> Improve: False pass or false failure
    Improve --> Replay: Same case and controls
    Replay --> Cleanup: Any result or interruption
    Cleanup --> Blocked: Cannot verify restoration
    Cleanup --> Reject: Wrong failure or no improvement
    Cleanup --> Verify: Controls discriminate
    Verify --> Reject: Case drift or failed gate
    Verify --> Keep: Healthy suite and real flow pass
    Keep --> Report
    Reject --> Report: Restore own unsupported edits
    Report --> Rank: More in scope
    Report --> [*]: Scope accounted for
    Blocked --> [*]
```

# First autonomous Demo — launch status

Updated: 2026-12-11 UTC. This file tracks evidence against [the launch contract](first-demo-launch.md). It contains no credentials or private state.

**State: implementation in progress; the new Demo is not launched or accepted.** [PR #59](https://github.com/blondahouse/missLea/pull/59) was merged at `5b78e0a953228e8113e96d67935a09119f9f995b` after [Synthetic Memory Lab](https://github.com/blondahouse/missLea/actions/runs/48880082052) and [LLM Router Lab](https://github.com/blondahouse/missLea/actions/runs/48880082216) passed. That was a documentation change, not a deployment.

| Gate | Current evidence / next check |
| --- | --- |
| Existing integration | November receipts prove four wakes and cross-wake D1 context; the later receipt proves a native alarm was scheduled, not that it fired. Obtain a fresh read-only status. |
| Demo Core and scheduler | Prepare a separately identified runtime; observe real native wakes on both sides of a UTC day boundary. |
| Living Memory and recovery | Reuse the existing Memory Manager. Verify isolated persistence, revision, retrieval, restart, no-action and deferral. |
| Model routing | Verify two independent no-billing routes and fail-closed behavior; no paid credentials or fallback. |
| Telegram and controls | Verify one authorized owner or test chat, rejection and deduplication, and pause/resume/stop. |
| Trusted Operator and cost | Use reviewed pinned source and the existing private control plane. Confirm actual Free entitlements and current usage before activation; public pricing is not account evidence. |

No legacy state or personal memory is being migrated. The completed handoff will include sanitized live receipts, known limits and the operator runbook. Update this page as gates are verified or become blocked.

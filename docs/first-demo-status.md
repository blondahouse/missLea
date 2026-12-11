# First autonomous Demo — launch status

Updated: 2026-12-11 UTC. This file tracks evidence against [the launch contract](first-demo-launch.md). It contains no credentials or private state.

**State: runtime merged and offline acceptance passed; no live Demo deployment or acceptance.** [PR #59](https://github.com/blondahouse/missLea/pull/59) was merged at `5b78e0a953228e8113e96d67935a09119f9f995b` after [Synthetic Memory Lab](https://github.com/blondahouse/missLea/actions/runs/48880082052) and [LLM Router Lab](https://github.com/blondahouse/missLea/actions/runs/48880082216) passed. That was a documentation change, not a deployment. [Runtime PR #60](https://github.com/blondahouse/missLea/pull/60) subsequently merged at `51a518e77462e833327eb8bd227de8642c356f1b`. [Native workerd validation](https://github.com/blondahouse/missLea/actions/runs/48883181950/job/150329866951) observed a SQLite Durable Object alarm, re-armed a lost alarm without resetting wake count, and verified that pause clears the alarm. This is offline validation, not a Cloudflare production wake.

| Gate | Current evidence / next check |
| --- | --- |
| Existing integration | Fresh read-only check on 2026-12-11 UTC: the isolated November lab is paused on its synthetic lifetime budget, with 12 wakes, 13 model calls (including one repair), 7 memory writes, 11 memory contexts, and no pending alarm. The lab was not modified. |
| Demo Core and scheduler | The isolated runtime, no-action handling, scheduler and owner controls passed CI. Deploy only after free access checks, then observe cloud-native wakes on both sides of a UTC day boundary. |
| Living Memory and recovery | Reuse the existing Memory Manager. Verify isolated persistence, revision, retrieval, restart, no-action and deferral. |
| Model routing | Two independent models are wired (Workers AI and Gemini); controlled fail-closed tests passed. Both dedicated accounts were confirmed on Free tiers on 2026-12-11 UTC. The Gemini Flash-Lite project showed unused quota (0/500 requests per day) and no billing setup; its dedicated credential was saved in the private vault. Live adapter probes are not yet verified. |
| Telegram and controls | Verify one authorized owner or test chat, rejection and deduplication, and pause/resume/stop. |
| Trusted Operator and cost | Read-only Operations preflight verified Workers access and showed no first Demo deployment on 2026-12-11. The API lacked billing-read permission; the signed-in account dashboard independently showed Workers Free and available daily/ storage quotas. The first credential has since been provisioned in the dedicated vault path. The operator deployment/control path is prepared for manual review; no account claims are inferred from public pricing. |

No legacy state or personal memory is being migrated. The completed handoff will include sanitized live receipts, known limits and the operator runbook. No runtime activation until verified Cloudflare Free usage, a Gemini project without billing, and a dedicated Telegram bot for the authorized test chat are available. Update this page as live gates are verified or become blocked.

# First autonomous Demo: operator runbook

Use this runbook for the isolated first Demo. The [launch contract](first-demo-launch.md) defines acceptance, and the [launch status](first-demo-status.md) records what has actually been verified. The November lab and TinyFund are outside this runbook.

## Check, pause, resume, stop

In the private Trusted Operator repository, open **Actions → Operator — First Demo manual release and controls → Run workflow**. Use `main`, select one operation, and enter the exact reviewed public commit SHA confirmed by the Demo's health and authenticated status. Do not enter tokens or chat IDs in the form.

| Operation | Effect and expected evidence |
| --- | --- |
| `status` | Read only. Confirm the current mode, wake count, and next native alarm. |
| `pause` | Owner pause. Confirm `mode: paused` and no physical alarm. Stored memories remain. |
| `resume` | Resume an intentionally paused instance when the owner wants that, or re-arm a confirmed lost alarm after checking the exact source and Free capacity. Confirm `mode: active` and a future physical alarm. Do not resume a healthy instance or override the agent's own pause as a routine check. |
| `stop` | End this instance's experiment. Confirm `mode: stopped` and no physical alarm. The app refuses to resume a stopped instance; do not use this where a pause would suffice. |

`new` means the experiment has not started. `agent_paused` is a valid agent decision. A successful wake can choose no action and schedule another wake. A quota deferral is not a request to upgrade the plan. On `blocked`, get authenticated status before acting; if a control delivery is uncertain, inspect the resulting state rather than reissuing it. Do not replay an ambiguous model call or Telegram reply.

## First-time activation and verification

1. Use only the reviewed dedicated Worker and pinned code, with its existing SQLite Durable Object, D1 memory, and private owner bot. Verify real Free entitlements and quotas before a release. Do not recreate or reset resources to pass verification.
2. Run one `probe` through the private Operator. Confirm that both fixed provider receipts passed. A Worker HTTP 200 alone does not mean the upstream model passed. Before start, each provider may be probed once per UTC day. A completed transport failure or timeout with no upstream HTTP response allows one retry that day. A passed provider keeps its receipt when the Operator probes both providers again. The retry consumes the second slot in the existing ledger.
3. Run `activate` once after both live passes. It checks the dedicated bot's existing webhook, sets it only if empty, and starts a native alarm. Verify `active` and the physical alarm. Neither the Operator nor the development computer drives ordinary wakes.
4. The owner can send `/demo-ping` in the dedicated private bot chat to check both directions. Its static response tests transport, not the agent's intentions. Retain sanitized receipts for multiple native wakes across a UTC day boundary; never force a substantive action just to produce a receipt.

## Capacity, recovery and portability

Workers AI and the direct Gemini route use independent providers. Keep the dedicated Gemini project without billing and Cloudflare on its Free plan; there is no paid fallback. The Demo policy currently caps wakes and each provider route at 24 per UTC day, contextual recall per wake, and stored writes at 512. Provider entitlements can change, so check actual account usage and limits, and defer rather than enabling paid capacity.

Cloudflare currently hosts the alarm and durable stores; Telegram is the owner channel. The code separates model adapters and the Memory Manager from those providers. For a future migration, export the authorized memory and operational state privately, validate a replacement against synthetic fixtures, and confirm ownership, alarms and webhook routing before switching. Preserve the existing instance until the replacement is accepted. The runtime does not need control of the Trusted Operator or access to its credentials.

Keep public evidence limited to commit IDs, dates and summarized results. Keep credentials, private chat data and raw provider bodies out of notes, workflow inputs and logs.

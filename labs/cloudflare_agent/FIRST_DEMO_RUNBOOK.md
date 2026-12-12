# First Demo runtime and operator handoff

This entry point is separate from the November trials. Do not use their Worker,
D1 or Telegram bot. Configure a fresh D1 from the existing Living Memory migration
and deploy exactly the reviewed commit through the private Trusted Operator.

## Before enabling

- Verify Cloudflare Workers, SQLite Durable Objects, D1 and Workers AI are on
  free, hard-capped plans that deny usage rather than billing excess. Verify
  current shared usage and room for the configured budget. The current catalog
  lists [Gemma 4 26B](https://developers.cloudflare.com/workers-ai/models/gemma-4-26b-a4b-it/)
  on the [Workers Free plan](https://developers.cloudflare.com/changelog/post/2026-07-28-models-require-workers-paid/).
  Account-wide provider limits remain authoritative.
- Verify a dedicated Gemini API project has **no billing account** and an allowlisted
  model supports free calls for that project and region. Set a service-restricted
  key only through the existing private operator. Set GEMINI_FREE_MODEL to
  gemini-3.5-flash-lite (preferred) or gemini-3.1-flash-lite only after verification.
  See [Gemini pricing](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite)
  and the [model catalog](https://aistudio.google.com/docs/models). No free-to-paid gateway.
  Current two direct fixed routes are a reversible alternative to ADR-001 Bifrost:
  no verified always-on free host for that pinned gateway is assumed. The
  providers use separate service domains even though both model families are
  published by Google; a Cloudflare Worker outage still affects the scheduler.
- Confirm free-tier provider data policies permit only synthetic non-personal
  content. No legacy data, documents, personal memory or secrets may be sent.
  The owner deliberately submits synthetic text through /demo followed by a space;
  ordinary chat is dropped. /demo-ping tests transport without model inference.
- Append binding MEMORY_DB for the dedicated database. Set secrets
  DEMO_ADMIN_TOKEN, TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET through the
  Trusted Operator. Use distinct random base64url administrator and webhook
  secrets (at least 32 characters). Set TELEGRAM_OWNER_ID to the authorized
  private chat's numeric user ID. The bot must be dedicated to this instance;
  register only message updates at the Worker /telegram webhook with its secret.
- Set FREE_CLOUDFLARE_VERIFIED=yes and FREE_GEMINI_VERIFIED=yes only after provider
  checks. They are deployment attestations, not replacements for provider-side
  billing controls. If entitlements cannot be verified, do not start the Demo.

## Operator controls

Before /start, use the dedicated administrator bearer token to POST both
/probe/cloudflare and /probe/gemini and confirm each returns result=pass. These
one-per-route-per-UTC-day checks use the actual adapters and shared call counter.
They accept no supplied query, exchange only a fixed synthetic decision, execute
no tool and do not start or alter the autonomous schedule. A failed/ambiguous
probe is recorded. Before start, a completed transport failure or timeout with
no upstream HTTP response allows one retry that UTC day for that route. Other
results, including a pass, stay in place until the next UTC day.

With the dedicated administrator bearer token, GET /status and POST /start,
 /pause, /resume or /stop. Start once; resume keeps counters and stored memories.
 Stop is terminal for this instance and retains its state; it does not delete or
 reinitialize D1. Pause drops queued messages and consumes already claimed work
 that cannot be safely replayed. A network operation already sent before pause
 cannot be recalled. Agent-selected pause is recorded separately. The
 administrator token and privileged routes are never provided to the model.
 The public /health route exposes only the instance class name and the
 nonsecret source commit set by the Trusted Operator via DEMO_SOURCE_SHA.
 Verify it exactly matches the reviewed source before /start; missing or
 malformed provenance is null and cannot prove deployment identity.

A native Durable Object alarm schedules each cycle. An active lease arms a
 two-minute recovery alarm before inference or outbound effects. On interrupted
 work, recover without reissuing the ambiguous effect. If /status reports a
 missing or stale alarm with no active lease, /resume safely rearms the existing
 object. Investigate repeated wake failures before rearming indefinitely.
 Sanitize receipts before publishing; never record headers, bot tokens, chat
 IDs, memory text or response bodies.

Conservative application caps per UTC day: 24 wake claims, up to 24 calls per
 route, 64 accepted inbound events; queue bound four; one 384-token generation
 per route per wake; at most one attempt per route. Memory mutations are capped
 at 512 lifetime to protect the small Demo store; this does not stop inference
 or recall. Silence is valid. If both routes exhaust quota, defer to next UTC
 day; other failures return to the ordinary cadence without a retry loop.

## Acceptance

Verify controlled fixtures separately from the free-running agent: no action,
 selected future wake, malformed output, both routes, fallback/deferral,
 D1 write/revise/retrieve across process restarts, denied requests, inbound
 dedupe, one confirmed outbound response, interrupted send not replayed, alarm
 recovery and owner controls. Use sanitized actual account usage and native
 live receipts across more than one UTC day. A successful offline suite or
 bundle is not live acceptance. Record observed limits and what is unverified.

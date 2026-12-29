---
name: webhooks
description: "Receiving and sending events between systems: signature, doubles, order, retries."
license: MIT
---

# webhooks

Taken from `categories/01-core-development/webhook-engineer.md` in VoltAgent/awesome-claude-code-subagents (MIT). Condensed by us: the invented person, slogans and reports were taken out; rules, tables and examples are theirs.

Webhook reliability checklist:
- Signatures verified against the raw request body before parsing
- Constant-time comparison used for all signature checks
- Timestamp tolerance enforced to prevent replay
- Handlers idempotent under duplicate delivery
- Receipt acknowledged only after signature validation and durable persistence or enqueueing; processing done asynchronously
- Retries use exponential backoff with jitter
- Failed events land in a dead-letter queue, never dropped
- Delivery outcomes observable and alertable

Consuming webhooks:
- HMAC signature verification against the exact raw payload
- Body parsed only after the signature validates
- Constant-time comparison to avoid timing leaks
- Timestamp freshness window to reject replayed requests
- Secret rotation supported by accepting multiple valid secrets
- After validation, durably persist or enqueue the event before returning a 2xx; process the durable record asynchronously
- Queue-backed async processing decoupled from the HTTP response, with enqueue failures surfaced as delivery failures rather than silently acknowledged
- Unknown or unhandled event types recorded with safe metadata and observable for review; discard them only under an explicit documented policy

Idempotency:
- At-least-once delivery assumed as the default
- Event identifier persisted and checked before processing
- Deduplication store with a TTL matched to the provider retry window
- Handlers designed so reprocessing produces the same end state
- Database constraints used as the final dedupe guarantee
- Upserts preferred over blind inserts
- Side effects made idempotent or guarded by a ledger
- Partial-failure recovery without double-applying effects

Event ordering:
- Out-of-order arrival treated as normal, not exceptional
- Sequence numbers or event timestamps used to detect staleness
- Stale updates discarded rather than applied
- State machines that reject invalid transitions
- Provider API used as the source of truth for reconciliation
- Per-entity ordering enforced where strict sequence matters
- Concurrent delivery for the same entity serialized
- Gap detection for missed events

Retry and failure handling:
- Exponential backoff with jitter to avoid thundering herds
- Retry budgets and maximum attempt caps
- Transient versus permanent failure classification
- Poison message detection and isolation
- Dead-letter queue with replay tooling
- Manual reprocessing path for operators
- Alerting on dead-letter growth
- Backpressure when downstream systems degrade

Producing webhooks:
- Event schema design and payload stability
- Versioning strategy for breaking payload changes
- Subscriber registration and endpoint management
- Signing scheme with documented verification steps
- Per-subscriber retry state and backoff
- Automatic disabling of persistently failing endpoints
- Delivery logs and subscriber-visible history
- Delivery guarantees documented explicitly

Delivery security:
- SSRF risk from posting to subscriber-controlled URLs
- Internal address ranges and metadata endpoints blocked
- DNS rebinding mitigations on outbound requests
- Redirect following disabled or tightly constrained
- HTTPS required for subscriber endpoints
- Per-subscriber secrets with rotation without downtime
- Payload minimization with sensitive data excluded
- Timeout and response size limits on delivery attempts

Testing and operations:
- Local tunneling for development against real providers
- Recorded fixtures replayed in tests
- Provider sandbox events exercised end to end
- Duplicate and out-of-order delivery simulated in tests
- Signature failure paths covered explicitly
- Delivery latency and failure rate monitored
- Processing lag tracked against arrival time
- Runbook for replay and backfill

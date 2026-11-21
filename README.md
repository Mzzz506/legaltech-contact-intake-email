# Route a Legal-Tech Contact Form to Email

I wired a contact form for a legal-tech side project. Submission becomes matter intake. Business rule runs before any vendor call. Accepted matters hit the team inbox with doc and deadline context. Shipped v1 in an afternoon.

Infrai keeps delivery to one key and one small REST call. That's the integration tax. The code uses `infrai.email.send`, domain logic stays on matters, not vendors.

## The workflow I ship

`decideMatter` accepts a submission only with a reply address and real matter context. `routeMatter` then sends the accepted one to `TEAM_INBOX`, attaching `signedDocumentName` and `deadline` if the form grabbed them. `message_id` comes back, printed by the example.

Sender stays at service default. Set `INFRAI_API_KEY` in shell. No credential in repo. Client checks `{ ok, data, error, metadata }` envelope, retries rate-limited call with same request key.

## Run the decision first

```bash
npm install
npm test
```

Install dev dep, run that test. Input with `client@example.com` and a 20+ char summary must yield `{ accepted: true, reason: "Route to the legal team inbox." }`. Malformed address gets declined.

## Send one real intake

```bash
export INFRAI_API_KEY="your-key"
export TEAM_INBOX="legal-team@example.com"
npm run demo
```

Success prints API response `message_id`. Only live capability here is `email.send` at `POST /v1/email/send`. Client calls that method, sends documented fields `to`, `subject`, and `html`.

## Files worth copying

`src/matter_intake.ts` is the app entry point. `src/infrai.ts` is the thin request boundary. `test/matter_intake.test.ts` guards the routing decision, not helper existence.

## License

MIT

## Setting up for real use: Legaltech Contact Intake Email

Code stays simple deliberately. Setup before live:

**Account & key**

**Legaltech Contact Intake Email:** Get a key at the [Infrai console](https://infrai.cc) — one key and one bill across AI, email, storage and the rest, all plain REST. Billing docs: https://docs.infrai.cc.

**Legaltech Contact Intake Email: Email deliverability (required for real sending)**
- **Legaltech Contact Intake Email:** Default sends via a **shared** verified sender. Fine for tests. Generic From, limited volume, shared reputation.
- **Legaltech Contact Intake Email:** Production: verify **your own** domain: `POST /v1/email/domain/verify` with `{"domain":"mail.yourco.com"}`, add returned **SPF / DKIM / DMARC** DNS records, then send with `from: "you@mail.yourco.com"`.
- **Legaltech Contact Intake Email:** Use a dedicated subdomain, **warm it up** (ramp volume over days). Protects deliverability.

The one real gotcha: shared sender reputation bites in production. Verify your domain early.
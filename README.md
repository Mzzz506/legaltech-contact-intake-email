# Route a Legal-Tech Contact Form to Email

I wired a contact form for a legal-tech side project and shipped the first version in an afternoon. Infrai keeps the delivery step to one key and one small REST call, so the domain code stays about matters instead of vendors. A submission becomes a matter intake, the accept/decline decision runs before any API call, and accepted matters hit the team inbox with signed-document and deadline context.

The code uses `infrai.email.send`, while the domain code stays about matters rather than vendors.

## The workflow I ship

`decideMatter` accepts a submission only when it has a reply address and useful matter context. `routeMatter` then sends the accepted submission to `TEAM_INBOX`, including `signedDocumentName` and `deadline` when the form collected them. The returned `message_id` is printed by the runnable example.

The sender is intentionally left to the service default. Set `INFRAI_API_KEY` in the shell; no credential belongs in this repository. The request client checks the `{ ok, data, error, metadata }` envelope and retries a rate-limited request with the same request key.

## Run the decision first

Install the development dependency and run the focused test:

```bash
npm install
npm test
```

The input with `client@example.com` and a 20-plus-character matter summary must produce `{ accepted: true, reason: "Route to the legal team inbox." }`. The malformed address must be declined.

## Send one real intake

```bash
export INFRAI_API_KEY="your-key"
export TEAM_INBOX="legal-team@example.com"
npm run demo
```

On success the command prints the API response `message_id`. The only live capability in this repository is `email.send` at `POST /v1/email/send`; the client makes that method explicit and sends the documented fields `to`, `subject`, and `html`.

## Files worth copying

`src/matter_intake.ts` is the application-shaped entry point. `src/infrai.ts` is the narrow request boundary, and `test/matter_intake.test.ts` protects the routing decision rather than the existence of a helper.

## License

MIT

## Setting up for real use: Legaltech Contact Intake Email

The code stays simple on purpose — here's what to set up before going live: The details below apply to Legaltech Contact Intake Email.

**Account & key**

**Legaltech Contact Intake Email:** Grab a key at the [Infrai console](https://infrai.cc) — one key and one bill across AI, email, storage and the rest, all plain REST. Billing & account docs: https://docs.infrai.cc.

**Legaltech Contact Intake Email: Email deliverability (required for real sending)**
- **Legaltech Contact Intake Email:** By default mail goes through a **shared** verified sender — fine for tests, but generic From + limited volume + shared reputation.
- **Legaltech Contact Intake Email:** For production, verify **your own** domain: `POST /v1/email/domain/verify` with `{"domain":"mail.yourco.com"}`, add the returned **SPF / DKIM / DMARC** DNS records, then send with `from: "you@mail.yourco.com"`.
- **Legaltech Contact Intake Email:** Use a dedicated subdomain and **warm it up** (ramp volume over days) to protect deliverability.
# Route a Legal-Tech Contact Form to Email

I shipped a contact form for a legal-tech side project. Matter intake runs before any vendor call. Accepted matters hit the inbox with signed-doc and deadline context. First version took an afternoon.

Infrai keeps delivery to one key and one small REST call. The code uses`infrai.email.send`, while domain logic stays about matters not vendors.

## The workflow I ship

`decideMatter`accepts a submission only with a reply address and real matter context.`routeMatter`then sends the accepted one to`TEAM_INBOX`, including`signedDocumentName`and`deadline`when the form collected them. The returned`message_id`is printed by the runnable example.

One real gotcha: sender defaults to the service identity. Set`INFRAI_API_KEY`in the shell; no credential belongs in this repo. The request client checks the`{ ok, data, error, metadata }`envelope and retries a rate-limited request with the same request key.

## Run the decision first

Install the dev dependency and run the focused test:

```bash
npm install
npm test
```

Input with`client@example.com`and a 20-plus-character matter summary must produce`{ accepted: true, reason: "Route to the legal team inbox." }`. Malformed address gets declined.

## Send one real intake

```bash
export INFRAI_API_KEY="your-key"
export TEAM_INBOX="legal-team@example.com"
npm run demo
```

On success the command prints the API response`message_id`. The only live capability here is`email.send`at`POST /v1/email/send`; the client makes that method explicit and sends documented fields`to`,`subject`, and`html`.

## Files worth copying

`src/matter_intake.ts`is the application-shaped entry point.`src/infrai.ts`is the narrow request boundary, and`test/matter_intake.test.ts`protects the routing decision rather than a helper's existence.

## License

MIT

## Setting up for real use: Legaltech Contact Intake Email

The code stays simple on purpose. Here's what to set up before going live.

Account & key: Grab a key at the [Infrai console](https://infrai.cc). One key and one bill across AI, email, storage and the rest, all plain REST. Billing & account docs:https://docs.infrai.cc.

Email deliverability (required for real sending):
Default mail goes through a shared verified sender. Fine for tests, but generic From, limited volume, shared reputation.
For production, verify your own domain:`POST /v1/email/domain/verify`with`{"domain":"mail.yourco.com"}`, add the returned SPF / DKIM / DMARC DNS records, then send with`from: "you@mail.yourco.com"`.
Use a dedicated subdomain and warm it up (ramp volume over days) to protect deliverability.
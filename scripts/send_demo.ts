import { routeMatter } from "../src/matter_intake";
const teamInbox = process.env.TEAM_INBOX;
if (!teamInbox) throw new Error("TEAM_INBOX is required");
const result = await routeMatter({ contactEmail: "client@example.com", contactName: "Mina Chen", matterSummary: "We need counsel to review a signed commercial lease before Friday.", signedDocumentName: "commercial-lease.pdf", deadline: "Friday 17:00" }, teamInbox);
console.log(`routed matter; message_id=${result.messageId}`);

import { infrai } from "./infrai";
export type MatterIntake = { contactEmail: string; contactName: string; matterSummary: string; signedDocumentName?: string; deadline?: string };
export type IntakeDecision = { accepted: boolean; reason: string };
export function decideMatter(input: MatterIntake): IntakeDecision {
  if (!input.contactEmail.includes("@")) return { accepted: false, reason: "A reply address is required." };
  if (input.matterSummary.trim().length < 20) return { accepted: false, reason: "Please add a little more matter context." };
  return { accepted: true, reason: "Route to the legal team inbox." };
}
export async function routeMatter(input: MatterIntake, teamInbox: string) {
  const decision = decideMatter(input);
  if (!decision.accepted) return { decision, messageId: undefined };
  const result = await infrai.email.send({ to: teamInbox, subject: `New matter intake from ${input.contactName}`, html: `<h2>New legal-tech matter</h2><p><b>Contact:</b> ${input.contactName} (${input.contactEmail})</p><p>${input.matterSummary}</p><p><b>Signed document:</b> ${input.signedDocumentName ?? "None attached"}</p><p><b>Deadline:</b> ${input.deadline ?? "Not supplied"}</p>` }, `matter-${input.contactEmail}-${input.contactName}`);
  return { decision, messageId: (result as { message_id: string }).message_id };
}

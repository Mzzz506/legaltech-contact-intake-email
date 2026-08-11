import { strict as assert } from "node:assert";
import { decideMatter } from "../src/matter_intake";
const accepted = decideMatter({ contactEmail: "client@example.com", contactName: "Mina", matterSummary: "We need counsel to review a signed commercial lease before Friday." });
assert.deepEqual(accepted, { accepted: true, reason: "Route to the legal team inbox." });
const declined = decideMatter({ contactEmail: "client.example.com", contactName: "Mina", matterSummary: "We need counsel to review a signed commercial lease before Friday." });
assert.equal(declined.accepted, false);
console.log("matter routing decision test passed");

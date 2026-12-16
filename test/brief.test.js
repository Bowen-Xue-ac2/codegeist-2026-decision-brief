import test from "node:test";
import assert from "node:assert/strict";
import { buildBrief, adfToText } from "../src/brief.js";

const p = (text) => ({ type: "paragraph", content: [{ type: "text", text }] });

const issue = {
  key: "OPS-12",
  fields: {
    summary: "Pick the payment provider for the AU launch",
    status: { name: "In Progress" },
    reporter: { displayName: "Mei Chen" },
    assignee: null,
    description: { type: "doc", content: [p("We need to choose Stripe or Adyen before January."), p("Owner: @Li Wei")] },
    issuelinks: [{ outwardIssue: { key: "OPS-3", fields: { summary: "AU launch plan" } } }],
  },
};
const comments = [
  { author: { displayName: "Li Wei" }, body: { type: "doc", content: [p("Agreed to drop PayPal because of fees.")] } },
  { author: { displayName: "Sam Roy" }, body: { type: "doc", content: [p("What is Adyen's FX markup for AUD?")] } },
  { author: { displayName: "Mei Chen" }, body: { type: "doc", content: [p("Waiting on finance for the fee comparison.")] } },
];

test("adfToText flattens paragraphs and mentions", () => {
  const t = adfToText({ type: "doc", content: [p("Owner: "), { type: "paragraph", content: [{ type: "mention", attrs: { text: "@Li Wei" } }] }] });
  assert.match(t, /Owner:/);
  assert.match(t, /@Li Wei/);
});

test("brief pulls decisions, open questions, people and links", () => {
  const b = buildBrief(issue, comments, [{ object: { title: "Fee comparison", url: "https://example.atlassian.net/wiki/fees" } }]);
  assert.equal(b.decision, "Pick the payment provider for the AU launch");
  assert.ok(b.alreadyDecided.some((s) => /drop PayPal/.test(s)));
  assert.ok(b.missingEvidence.some((s) => /No owner assigned/.test(s)));
  assert.ok(b.missingEvidence.some((s) => /FX markup/.test(s)));
  assert.ok(b.missingEvidence.some((s) => /Waiting on finance/.test(s)));
  assert.match(b.involved, /Mei Chen/);
  assert.match(b.involved, /Li Wei/);
  assert.ok(b.linkedContext.some((s) => /OPS-3/.test(s)));
  assert.ok(b.linkedContext.some((s) => /Fee comparison/.test(s)));
  assert.equal(b.commentCount, 3);
});

test("empty issue reports what is missing", () => {
  const b = buildBrief({ fields: { summary: "Untitled" } }, [], []);
  assert.deepEqual(b.alreadyDecided, ["Nothing decided yet."]);
  assert.ok(b.missingEvidence.includes("No decision recorded yet in the description or comments."));
  assert.deepEqual(b.linkedContext, ["No linked issues or pages found."]);
});

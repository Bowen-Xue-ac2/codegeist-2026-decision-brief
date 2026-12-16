// Renders the Decision Brief output for sample Jira issues as a static HTML page,
// so the brief logic can be reviewed before the Forge app is deployed.
import { writeFileSync } from "node:fs";
import { buildBrief } from "../src/brief.js";

const p = (text) => ({ type: "paragraph", content: [{ type: "text", text }] });
const samples = [
  {
    name: "OPS-12 · Payment provider for the AU launch",
    issue: {
      fields: {
        summary: "Pick the payment provider for the AU launch",
        status: { name: "In Progress" },
        reporter: { displayName: "Mei Chen" },
        assignee: null,
        description: { type: "doc", content: [p("We need to choose Stripe or Adyen before January."), p("Owner: @Li Wei")] },
        issuelinks: [{ outwardIssue: { key: "OPS-3", fields: { summary: "AU launch plan" } } }],
      },
    },
    comments: [
      { author: { displayName: "Li Wei" }, body: { type: "doc", content: [p("Agreed to drop PayPal because of fees.")] } },
      { author: { displayName: "Sam Roy" }, body: { type: "doc", content: [p("What is Adyen's FX markup for AUD?")] } },
      { author: { displayName: "Mei Chen" }, body: { type: "doc", content: [p("Waiting on finance for the fee comparison.")] } },
    ],
    remote: [{ object: { title: "Fee comparison", url: "https://example.atlassian.net/wiki/fees" } }],
  },
  {
    name: "FIN-41 · Vendor renewal with owner assigned",
    issue: {
      fields: {
        summary: "Renew or switch the market-data vendor",
        status: { name: "To Do" },
        reporter: { displayName: "Ana Silva" },
        assignee: { displayName: "Ana Silva" },
        description: { type: "doc", content: [p("The current contract ends in March."), p("Finance approved a 5% budget increase.")] },
        issuelinks: [],
      },
    },
    comments: [
      { author: { displayName: "Tom Park" }, body: { type: "doc", content: [p("We decided to request quotes from two alternatives.")] } },
      { author: { displayName: "Ana Silva" }, body: { type: "doc", content: [p("Need confirmation of the renewal price by Jan 20?")] } },
    ],
    remote: [],
  },
  {
    name: "NEW-1 · Empty issue",
    issue: { fields: { summary: "Untitled decision" } },
    comments: [],
    remote: [],
  },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const list = (items) => `<ul>${items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;

const cards = samples.map((s) => {
  const b = buildBrief(s.issue, s.comments, s.remote);
  return `<section class="card">
  <h2>${esc(s.name)}</h2>
  <p><strong>Decision to make:</strong> ${esc(b.decision)} (${esc(b.status)})</p>
  <p><strong>Who is involved:</strong> ${esc(b.involved)}</p>
  <p><strong>Already decided:</strong></p>${list(b.alreadyDecided)}
  <p><strong>Still open or missing:</strong></p>${list(b.missingEvidence)}
  <div class="ctx"><strong>Linked context</strong>${list(b.linkedContext)}</div>
  <p class="foot">Based on the issue description and ${b.commentCount} comment(s). Check the sources before acting.</p>
</section>`;
}).join("\n");

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Decision Brief for Business Teams · preview</title>
<style>
body{font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#f4f5f7;color:#172b4d;margin:0;padding:32px}
main{max-width:820px;margin:auto}
h1{font-size:26px;margin:0 0 4px}
.sub{color:#5e6c84;margin:0 0 24px}
.card{background:#fff;border:1px solid #dfe1e6;border-radius:8px;padding:16px 20px;margin-bottom:20px}
.card h2{font-size:16px;color:#0052cc;margin:0 0 8px}
.ctx{background:#deebff;border-radius:6px;padding:8px 12px;margin-top:8px}
ul{margin:4px 0 8px 20px;padding:0}
.foot{color:#6b778c;font-size:13px}
</style></head><body><main>
<h1>Decision Brief for Business Teams</h1>
<p class="sub">Preview of the brief logic on sample Jira issues. The Forge issue panel will show the same brief on a real issue once the app is deployed. Work in progress for Codegeist 2026, not submitted.</p>
${cards}
</main></body></html>\n`;
writeFileSync(new URL("./index.html", import.meta.url), html);
console.log("wrote preview/index.html", html.length, "bytes");

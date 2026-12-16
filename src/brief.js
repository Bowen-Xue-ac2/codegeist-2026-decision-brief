// Pure brief builder: turns a Jira issue plus its comments into a short decision brief.
// Kept free of Forge imports so it can be unit-tested locally before deploy.

const DECISION_RE = /\b(decid(ed|e|ing)|decision|agree(d)?|approved?|go with|chose|chosen|we will|won't|will not)\b/i;
const OPEN_RE = /\b(open question|unclear|tbd|to be decided|need(s)? (data|evidence|confirmation|input)|blocked|waiting (on|for)|missing|unknown|who owns)\b|\?/i;
const OWNER_RE = /\b(owner|owns|responsible|assignee|accountable)\b/i;

export function adfToText(node) {
  if (node == null) return "";
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(adfToText).join("");
  if (node.type === "text") return node.text || "";
  if (node.type === "mention") return "@" + (node.attrs?.text || "").replace(/^@/, "");
  const inner = adfToText(node.content);
  const block = ["paragraph", "heading", "listItem", "blockquote", "codeBlock"].includes(node.type);
  return block ? inner + "\n" : inner;
}

function sentences(text) {
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function uniq(list, max) {
  const seen = new Set();
  const out = [];
  for (const s of list) {
    const k = s.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      out.push(s);
    }
    if (out.length >= max) break;
  }
  return out;
}

/**
 * @param issue  Jira issue JSON (fields.summary, fields.description, fields.assignee, fields.reporter, fields.status, fields.issuelinks)
 * @param comments  array of Jira comment JSON ({author.displayName, body, created})
 * @param remoteLinks  array of Jira remote links ({object.title, object.url})
 */
export function buildBrief(issue, comments = [], remoteLinks = []) {
  const f = issue?.fields ?? {};
  const description = adfToText(f.description).trim();
  const commentTexts = comments.map((c) => ({
    author: c?.author?.displayName || "unknown",
    text: adfToText(c?.body).trim(),
  }));
  const all = [...sentences(description), ...commentTexts.flatMap((c) => sentences(c.text))];

  const decided = uniq(all.filter((s) => DECISION_RE.test(s) && !s.endsWith("?")), 5);
  const open = uniq(all.filter((s) => OPEN_RE.test(s)), 5);

  const people = new Set();
  if (f.assignee?.displayName) people.add(f.assignee.displayName + " (assignee)");
  if (f.reporter?.displayName) people.add(f.reporter.displayName + " (reporter)");
  for (const c of commentTexts) if (c.author !== "unknown") people.add(c.author);
  for (const s of all.filter((s) => OWNER_RE.test(s))) {
    for (const m of s.matchAll(/@([\w .'-]+)/g)) people.add(m[1].trim());
  }

  const links = [];
  for (const l of f.issuelinks ?? []) {
    const other = l.outwardIssue || l.inwardIssue;
    if (other?.key) links.push(other.key + (other.fields?.summary ? ": " + other.fields.summary : ""));
  }
  for (const r of remoteLinks) {
    const t = r?.object?.title || r?.object?.url;
    if (t) links.push(t + (r?.object?.url && r?.object?.title ? " (" + r.object.url + ")" : ""));
  }

  const missing = [...open];
  if (!f.assignee?.displayName) missing.unshift("No owner assigned to this issue.");
  if (decided.length === 0) missing.push("No decision recorded yet in the description or comments.");

  return {
    decision: f.summary || "(untitled issue)",
    status: f.status?.name || "unknown",
    involved: [...people].join(", ") || "No one named yet",
    alreadyDecided: decided.length ? decided : ["Nothing decided yet."],
    missingEvidence: uniq(missing, 6).length ? uniq(missing, 6) : ["No open questions found."],
    linkedContext: links.length ? uniq(links, 8) : ["No linked issues or pages found."],
    commentCount: comments.length,
  };
}

import Resolver from "@forge/resolver";
import api, { route } from "@forge/api";
import { buildBrief } from "../brief.js";

const resolver = new Resolver();

async function getJson(path) {
  const res = await api.asUser().requestJira(path);
  if (!res.ok) throw new Error("Jira " + res.status + " for " + path);
  return res.json();
}

resolver.define("getDecisionBrief", async ({ context }) => {
  const issueKey = context?.extension?.issue?.key;
  if (!issueKey) throw new Error("Open this panel on a Jira issue.");
  const issue = await getJson(
    route`/rest/api/3/issue/${issueKey}?fields=summary,description,assignee,reporter,status,issuelinks`
  );
  const comments = await getJson(route`/rest/api/3/issue/${issueKey}/comment?maxResults=100`);
  let remote = [];
  try {
    remote = await getJson(route`/rest/api/3/issue/${issueKey}/remotelink`);
  } catch (e) {
    remote = [];
  }
  return { issueKey, ...buildBrief(issue, comments?.comments ?? [], Array.isArray(remote) ? remote : []) };
});

export const handler = resolver.getDefinitions();

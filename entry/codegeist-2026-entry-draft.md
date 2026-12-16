# Codegeist 2026 — entry draft and submission checklist

Status: DRAFT ONLY. Not registered, not deployed, not submitted. Bowen approves any final submission.
Competition: Codegeist 2026 (Atlassian, Sydney, Australia) — https://codegeist2026.devpost.com/
Rules: https://codegeist2026.devpost.com/rules
Deadline: registration and submission close Tue Dec 22, 2026, 12:00 pm PST = Wed Dec 23, 2026, 04:00 Shanghai time.
Prize pool: $120,000 cash. Track to enter: Apps for Business Teams.

## Draft submission text

**Project name:** Decision Brief for Business Teams

**Elevator pitch:** A Jira issue panel that turns an issue's description, comments, people and links into a one-screen brief: the decision to make, who is involved, what was already decided, what is still open or missing, and the linked context.

**About the project**

Business teams often reopen a Jira issue and have to reread a long thread to learn what decision is pending, who owns it, what was already agreed, and what is still blocked. Decision Brief puts that on the issue itself.

When someone opens the issue panel, the app reads the issue as the viewing user: summary, description, status, assignee, reporter, linked issues, comments and remote links. It then builds a short brief with:

- Decision to make, and the issue status
- Who is involved: assignee, reporter, commenters, and people named as owner
- Already decided: sentences that record a decision or agreement
- Still open or missing: open questions, blockers, items waiting on someone, a missing owner, or no decision recorded yet
- Linked context: linked Jira issues and remote links such as Confluence pages

The brief is built from the issue text itself, so every line can be traced back to the description or a comment. The panel tells the reader how many comments it used and to check the sources before acting.

**How it is built**

- Atlassian Forge app with a `jira:issuePanel` module (UI Kit), category Apps for Business Teams.
- A resolver calls the Jira REST API as the viewing user (`asUser`), so the brief only includes issues and links that person can already see.
- Scopes requested: `read:jira-work`, `read:confluence-content.summary`, `read:confluence-content.permission`. The app does not write to Jira.
- The brief logic is a separate module with local tests (3 of 3 passing as of Dec 16, 2026).
- Preview of the brief on three sample issues: https://gist.github.com/Bowen-Xue-ac2/1bed1ea1f57bb6d628d57a3d40d147f5

**How it meets the technology requirement**

It is a Forge app with a Forge manifest and a Jira issue panel module, integrated with Jira. It reads Jira issue data, comments, linked issues and remote links to give business teams the decision context already stored in the issue.

**Built with (planned):** Atlassian Forge, Forge UI Kit, Jira REST API, JavaScript.

**Category:** Apps for Business Teams.
**Bonus prizes:** none claimed yet. A bonus would need extra modules (for example a Rovo agent, Atlassian MCP, or Teamwork Graph) that are not built.

## Submission checklist

From the official rules, checked Dec 16, 2026.

- [ ] Join the hackathon on Devpost (free; sign in with GitHub or Google). Blocked earlier on a Google phone prompt / GitHub password, so this still needs Bowen.
- [ ] Free Atlassian Cloud developer account, then `forge login` and `forge register`.
- [ ] Replace the placeholder app id in `manifest.yml`.
- [ ] Install app dependencies and confirm the Forge UI Kit imports build.
- [ ] `forge deploy`, then install on a developer site.
- [ ] Open the panel on real Jira issues and fix anything the sample preview did not show.
- [ ] Create the installation link for judges (Forge "start sharing your app") and test it.
- [ ] Write install and configuration instructions for the judges' environment.
- [ ] Record a demo video under 5 minutes showing the panel working in Jira. Upload it as public on YouTube. No third-party trademarks or copyrighted music without permission.
- [ ] Paste the description above, the technology explanation, category, video link and installation link into the Devpost submission.
- [ ] Bowen reviews and submits. Nothing is submitted without his OK.

## Eligibility note

The rules exclude residents of places where US or local law prohibits participation, naming Brazil, Quebec, Russia, Belarus, Crimea, Cuba, Iran, North Korea, Syria, Sudan, Myanmar and OFAC-designated countries. Mainland China is not named. Entrants must be at least the age of majority where they live.

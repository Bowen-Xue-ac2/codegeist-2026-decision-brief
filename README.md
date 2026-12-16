# Decision Brief (Codegeist 2026)

Working title: **Decision Brief for Business Teams**  
Category: Apps for Business Teams  
Deadline: registration/submission close Dec 22, 2026 12:00 pm PST (= Dec 23, 04:00 Asia/Shanghai)

Forge issue-panel scaffold for Jira. On an issue it will eventually gather linked pages, owner, and earlier decisions into a short brief.

## Status (2026-12-15, evening)

- The brief logic now works on real inputs. `src/brief.js` reads the issue description (Atlassian document format), comments, assignee/reporter, linked issues and remote links, and returns: decision to make, status, people involved, what was already decided, what is still open or missing, and linked context.
- The resolver (`src/resolvers/index.js`) fetches those from the Jira REST API as the viewing user, and the panel (`src/frontend/index.jsx`) shows them as lists.
- Local tests: `node --test test/brief.test.js` passes 3 of 3 on sample issue data.
- Not registered, deployed, or submitted. Devpost join is still blocked on Bowen's Google phone prompt / GitHub password.
- Next after join: `forge login` / `forge register`, replace app id in `manifest.yml`, `forge deploy`, `forge install` (or `--demo-site`), check the panel on a real issue, then demo video.

## Local layout

```
manifest.yml
package.json
README.md
src/
  index.js
  frontend/index.jsx
  resolvers/index.js
```

## Rules reminder

Entry must be a Forge app integrated with at least one of Jira, Confluence, JSM, Bitbucket, Teamwork Graph, or Rovo. Judges need an installation link and a public YouTube demo under 5 minutes. No final submission without Bowen's OK.

## Build check (2026-12-17, morning)

- Added the dependencies the panel imports but `package.json` was missing: `react`, `react-dom`, `@forge/bridge`, plus `buffer` (needed by a transitive dependency when bundling for the browser).
- The panel (`src/frontend/index.jsx`) now bundles cleanly with esbuild, including React and Forge UI Kit. Before this change it failed to resolve `react` and `@forge/bridge`.
- The resolver (`src/index.js`) bundles for Node.
- Local tests still pass 3 of 3.
- `forge lint` could not run: the Forge CLI 16.2.0 is installed on the build machine but not logged in to an Atlassian account. Registering, deploying and creating the installation link need a free Atlassian developer account login.
- Still not registered on Devpost, not deployed, not submitted.

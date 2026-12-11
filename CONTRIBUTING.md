# Contributing to Stupefy

Thank you for contributing to **Stupefy**! This repository is part of **OpenCode '26** (13 Dec 2026 – 17 Jan 2027). PRs that do not follow these guidelines will not be accepted.

## 1. Local Setup

Requires **Node.js** (see `.nvmrc`) and **pnpm**:

```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm test
```

## 2. Issue Types & Claiming Rules

Every issue carries exactly one type label:

- **Open for All (`type: open`):** No claim required. Every PR that meets the acceptance criteria earns full points (1 accepted contribution per person unless stated otherwise).
- **Competitive (`type: competitive`):** No claim required. Open a **draft PR** while working and mark it **Ready for Review** before the deadline. The mentor chooses the best PR; only the winner earns points.
- **First Come, First Served (`type: fcfs`):** Comment on an `available` issue to claim it. You may hold at most **3 FCFS issues across all OpenCode '26 repositories** and **1 per repository**. Deadlines depend on points (2 days for 10–20 pts; 3 days for 30–40 pts; 4 days for 50 pts, plus up to 12h at mentor discretion). Missing a deadline reopens the issue and prevents re-claiming it.

> **Blocked issues:** Issues labelled `blocked` cannot be claimed until their dependencies are merged.

## 3. Pull Request Workflow

1. **Fork first:** Fork the repository and create a branch in your fork. Do not commit directly to `main`.
2. **First line of PR description (mandatory):**
   ```text
   Issue: #<issue_number>
   ```
   The `#` is required for the OpenCode PR bot and leaderboard.
3. **Conventional Commits:** Use `feat:`, `fix:`, `docs:`, `test:`, or `chore:` in commit messages and PR titles.
4. **Small, focused PRs:** One issue per PR, no unrelated edits, no commented-out code, and no secrets.
5. **Iterate in the same PR:** When reviewers request changes, push updates to the same PR rather than closing and opening a new one.
6. **Tests & docs:** Feature PRs must include tests (target >=80% line coverage for `core`, `markdown`, `renderer`); bug-fix PRs must include a regression test; UI/theme PRs must include screenshots.
7. **AI assistance disclosure:** Disclose substantial AI assistance in the PR checklist.

## 4. Engineering Standards

- **Strict TypeScript:** ESM everywhere (`"type": "module"`), no `any` without an inline justification comment.
- **Package boundaries:** `core` never imports from `cli`; `markdown` never imports from `renderer`; shared types live only in `@stupefy/shared`.
- **Cross-platform paths:** Use `node:path` for filesystem paths and POSIX separators for URLs.
- **TSDoc:** Document all exported functions, types, and classes.

## 5. Support & Conduct

- Register at `events.geekhaven.in` and join the OpenCode Discord server for support in `#stupefy`.
- All interactions are subject to the [Code of Conduct](CODE_OF_CONDUCT.md) and OpenCode '26 conduct rules (one account per person; no duplicate accounts, point farming, or claiming without working).

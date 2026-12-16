# Day-2 operator runbook

This is the handoff for whoever owns `macovin-frontend` after stand-up.
If Macovin (or any agent shop) walks away tomorrow, you should still be able
to ship from the files in this repo, the tracker habit, and the gates below.

Macovin is who you pay. Meanwhile is the factory that keeps the habit.

## Source of truth

| What | Where |
| --- | --- |
| How agents work this repo | [`AGENTS.md`](../AGENTS.md) |
| Company voice | [macovin/AGENTS.md](https://github.com/loraxx753/macovin/blob/master/AGENTS.md) |
| Offer Site voice notes / parse | [brand-identity briefs](https://github.com/loraxx753/macovin-brand-identity/tree/main/briefs) (`offer-site-voice-notes.md`, `offer-site-voice-parse.md`) |
| Shared vocabulary | `offer-site-shared-vocabulary.md` in that briefs folder |
| Claim sheet (prices / honesty) | `offer-site-claim-sheet.md` in that briefs folder |
| Acceptance language (Gherkin) | [`features/`](../features/) (shared lock; not a Cucumber runner yet) |
| Work page proof list | [`src/lib/examples.ts`](../src/lib/examples.ts) |
| Contact API | [macovin-backend](https://github.com/loraxx753/macovin-backend) |

Do not publish list prices on the UI. Do not invent stranger closes or named-person case studies past
the claim sheet and anonymization rules in `AGENTS.md`.

## Ticket → ship → Done

1. Open or pick up a ticket in Jira project `MAC` (https://macovin.atlassian.net).
2. Move it to **In Progress**.
3. Branch from fresh `main`.
4. Implement on that branch. Keep feature PRs free of optional Storybook /
   docs / extra tests unless that *is* the ticket.
5. Open a PR into `main`. Wait for CI (see below).
6. Merge when checks are green and review is clean.
7. Comment on the ticket: PR link, merge SHA, what landed, what was not
   included. Move the ticket to **Done**.
8. If the ticket had a parent epic and every child is Done, close the epic too.

Tracking is a byproduct of shipping. Do not hold a feature open for
housekeeping. File Storybook, tests, and docs as their own tickets.

## Local commands

Node 20+. From the repo root:

```bash
npm install
npm run dev          # http://localhost:5173
npm run lint
npm run build
npm run serve        # production preview on 4173
npm run test:e2e     # Playwright (anchors + WCAG axe); builds first
npm run storybook    # http://localhost:6006
npm run build-storybook
```

Contact form needs [macovin-backend](https://github.com/loraxx753/macovin-backend)
on port 3001 in dev, or set `MACOVIN_API_BASE_URL`. Empty means mailto fallback.
See [`README.md`](../README.md).

## What CI means

Workflow: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml).

Runs on every pull request and every push to `main`:

| Check | Command / meaning |
| --- | --- |
| Lint, build, e2e | `npm run lint`, `npm run build`, Playwright e2e (incl. WCAG axe on `/`) |
| Storybook build | `npm run build-storybook` |

**Red CI:** do not merge. Fix the failing job on the branch, push, and wait for
green. Local reproduction:

- Lint / type noise → `npm run lint` (and `npx tsc --noEmit -p .` if needed)
- Build → `npm run build`
- E2e → `npm run test:e2e`
- Storybook → `npm run build-storybook`

Green CI means the gates passed for that commit. It does not replace product
judgment or copy review against the briefs.

## Deploy

Railway builds with `npm run build` and starts with `npm start`
([`railway.json`](../railway.json)). Merges to `main` redeploy when the
Railway service is hooked to this GitHub repo.

`MACOVIN_API_BASE_URL` is baked in at **build** time. Change it on the
frontend Railway service, then redeploy. Full env notes live in
[`README.md`](../README.md).

## Clean-exit checklist

You own Day-2 when:

- [ ] This GitHub repo is under your org/account (or you have admin on it)
- [ ] Jira (or your tracker) is yours; the ticket → PR → Done habit is documented
- [ ] GitHub Actions runs without depending on a Macovin-only secret
- [ ] Railway (or your host) and DNS are under your billing
- [ ] You can edit the brand-identity briefs and company docs (or your copies)
- [ ] Cursor / LLM seats, if used, are on your bill
- [ ] Someone on your side can open a ticket, run the local commands above, and
      read a red CI log without paging the stand-up crew

When those boxes are checked, exit is clean: the rails stay in the files.

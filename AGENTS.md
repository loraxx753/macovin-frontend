# AGENTS

Scope: this file applies to all work under macovin-frontend/.

## Repo Identity
- Canonical role: the Macovin company site (people-facing front door).
- Stack: React + TypeScript + Webpack + Tailwind.
- UI conventions follow [MeanwhileJS/meanwhile](https://github.com/MeanwhileJS/meanwhile): page components with a static `.path`, `cn`, Atoms / Molecules / Organisms folders.
- API: [macovin-backend](https://github.com/loraxx753/macovin-backend) (`POST /api/contact`). Company docs and voice: [macovin](https://github.com/loraxx753/macovin).

## Fast Start
- Install: `npm install`
- Dev: `npm run dev` (port 5173)
- Lint: `npm run lint`
- Build: `npm run build`
- Serve the build: `npm start`
- E2E: `npm run test:e2e` (Playwright; `npx playwright install chromium` if browsers are missing)
- Storybook: `npm run storybook` / `npm run build-storybook`
- Day-2 handoff: [`docs/day-2-runbook.md`](docs/day-2-runbook.md)

## Verify before PR (XL rails)
This repo is EngineeringTrack sample rails. Before opening a PR, run the same gate CI runs locally and fix failures here:

1. `npm run lint`
2. `npx tsc --noEmit -p .`
3. `npm run build`
4. `npm run test:e2e`
5. `npm run build-storybook`

UI copy or layout changes also get a quick visual pass on the changed pages. Do not treat lint+build alone as enough.

## Architecture Notes
- Browser routing (`/work`, not `/#/work`). The server must send `index.html` for every path; `serve -s`, the dev server, and the `Staticfile` do.
- The Work page list lives in `src/lib/examples.ts`. Don't add a second copy in the backend.
- `MACOVIN_API_BASE_URL` is baked in at build time. Empty means the contact form falls back to mailto.

## Jira
- Site: https://macovin.atlassian.net
- Project: `MAC`
- Default issue type: Task
- Create and update tickets in `MAC` unless the user names another project. Factory work goes in `MNWL` (Meanwhile), Shimmering Stars work in `SS`.
- Pair backend work with `macovin-backend` under the same `MAC` ticket.
- Loop: create a ticket when the work starts, do it on a branch, open a PR, merge, then mark the ticket **Done** with a short comment of what landed (PR link, what changed, what's not included). Tracking is a byproduct of shipping, not a ceremony before code.
- Do not hold a feature open for tests or docs. File those as housekeeping on their own tickets.

## Working Rules for Agents
- Match the company voice from [macovin/AGENTS.md](https://github.com/loraxx753/macovin/blob/master/AGENTS.md): contractions, plain sentences, no em dashes.
- Before drafting or rewriting public UI copy, read the Offer Site voice notes
  (and the myself/repo voice parse they build on) in the brand-identity briefs:
  `briefs/offer-site-voice-notes.md`, `briefs/offer-site-voice-parse.md`. Prefer
  **voice repo** over "bible" in all copy.
- This season’s ridge (hard to misread): **pitch site, no public dollars**.
  Sizes Small → XXL as process chapters. **Macovin** is who you pay and the
  **tip of the spear**. **Meanwhile** is the factory. Work is proof by size:
  Small anonymous voice loop; Medium **Shimmering Stars** (clock: deliverables
  getting faster); Large brand-persona **idea**; XL tip-of-spear + Meanwhile;
  XXL pocket R&D (super-task + agent employees), not a cold buy. Later site
  ideas stay labeled ideas. Do not credit Macovin for third-party Wix sites.
- Anonymization: public copy names no people. Work may name shipped products
  Macovin/Meanwhile actually ran (e.g. Shimmering Stars). No named-person case
  studies. No Founder OS / RSD / XXL-as-cold-menu. No cast/persona names or
  bookshelves on the public site.
- Dollars: **do not publish list prices** on the UI. Conversation / SOW only,
  from the Offer Site claim sheet (`briefs/offer-site-claim-sheet.md`). Do not
  invent prices, dates, bridge amounts, stranger closes, or payback claims.
- Shared words for new home sections: `briefs/offer-site-shared-vocabulary.md`.
  Company plan context: [PLAN.md](https://github.com/loraxx753/macovin/blob/master/PLAN.md).

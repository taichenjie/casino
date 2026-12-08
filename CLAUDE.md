@AGENTS.md

# Casino

A play-money casino site in Next.js 16 (App Router, static export, Turbopack), React 19, Tailwind 4 and Motion. It is live at https://casino.piece-room.workers.dev (Cloudflare, free). The lobby is `/`, and each table has its own route: `/blackjack`, `/poker`, `/roulette`, `/baccarat`, `/craps` and `/card-counting`. The table list lives in `src/features/casino/games.ts`, and the site name in `src/config/site.ts`.

## Standing rules

- **Virtual chips only.** No real money, no deposits, no withdrawals, no prizes and no cash value. Ever.
- **Original games only.** Classic table games and familiar mechanics are fine. Never copy a specific casino's or game's name, branding, art or look.
- **No casino or country names.** Describe rules in general terms (e.g. "single-zero wheel", "dealer stands on all 17s"), never as a named casino's, operator's or country's rules.
- **No backend until it's needed.** Everything runs in the browser; the bankroll lives in localStorage.
- **Credentials:** keys go in `.env.local` (git-ignored). Never handle or type in secrets.
- **Approval at milestones.** Plan bigger features first, and build only after the user agrees.
- **Git:** commit, merge or push only when the user asks. End commit messages with the Co-Authored-By line.
- **Going live:** the site deploys to Cloudflare on every push to `main`, so pushing to `main` needs the user's explicit yes.

## Working conventions

- Pure game rules go in `logic.ts` files, with `logic.test.ts` beside them (Node's test runner, relative `.ts` imports). UI goes in `components/`.
- Before calling work done, run `npm run check` (lint, typecheck, tests, build) and test in the browser on port 3000.
- All games share the bankroll in `src/features/casino/bankroll.ts`. Stakes come off with `withdraw` and payouts go back with `settle`; a pending payout is kept in localStorage so leaving mid-round still pays.
- Self-hosted fonts in `src/app/fonts` (OFL licences included). Don't use `next/font/google`.

# Casino

Table classics and strategy trainers, played with virtual chips. No real money, no deposits and no prizes.

Tables: Blackjack, Texas Hold’em (against bots), Roulette, Baccarat, Craps and a Hi-Lo card counting trainer. One shared bankroll and league ladder runs across every table.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run check` | Lint, typecheck, tests and production build |
| `npm test` | Unit tests for the game rules (Node's test runner) |

Needs Node 20.9 or newer.

## Deploying

The site is plain static files: `npm run build` writes them to `out/`. Cloudflare serves them for free (settings in `wrangler.jsonc`). Cloudflare is connected to this repo, so every push to `main` builds (`npm run build`) and deploys (`npx wrangler deploy`) by itself. To try the deployed version locally: `npm run build && npx wrangler dev`.

## Structure

- `src/app/` routes: the lobby at `/`, one folder per table.
- `src/features/casino/` game rules (`logic.ts` + tests) and UI (`components/`), plus the shared bankroll (`bankroll.ts`) and economy (`economy.ts`).
- `src/components/` shared motion and UI pieces.
- `src/app/fonts/` self-hosted fonts with their OFL licences.

The site name is a placeholder in `src/config/site.ts`.

## Blackjack rules source

The blackjack table implements **"Blackjack (RWS) Game Rules, Version 5"** (effective 11 June 2019), approved by Singapore's Gambling Regulatory Authority and published at gra.gov.sg → Game Rules for Casinos (RWS) → Blackjack and Pontoon Games. Rules live in `src/features/casino/blackjack/rules.ts` as data so other houses (e.g. Resorts World Genting) can be added once their rules are confirmed. Basic strategy is **computed** from those rules in `strategy.ts` (infinite-deck model, no re-split modelling), not copied from a chart.

## Texas Hold'em

`src/features/casino/poker/`:

- `evaluator.ts` — best-5-of-7 hand scoring and names.
- `engine.ts` — pure no-limit cash-game state machine (blinds, heads-up rules, minimum raises, incomplete all-ins, side pots, split pots). No UI or browser code, so it can run on a game server when multiplayer arrives. Fuzz-tested over 2,000 random hands for chip conservation.
- `bots.ts` — Chen-formula preflop + Monte Carlo equity postflop, pot odds, position, personalities; four difficulties (expert reads your tendencies).
- `session.ts` — buy-in from the bankroll; the table stack is saved after every action and returned to the bankroll if the page is closed.


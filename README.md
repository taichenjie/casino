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

## Structure

- `src/app/` routes: the lobby at `/`, one folder per table.
- `src/features/casino/` game rules (`logic.ts` + tests) and UI (`components/`), plus the shared bankroll (`bankroll.ts`) and economy (`economy.ts`).
- `src/components/` shared motion and UI pieces.
- `src/app/fonts/` self-hosted fonts with their OFL licences.

The site name is a placeholder in `src/config/site.ts`.

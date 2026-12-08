/**
 * The casino's tables. The lobby cards and the game tabs in the casino bar
 * are both generated from this list, so adding a table only needs a change
 * here (plus its route folder in src/app).
 */

export type Table = {
  name: string;
  blurb: string;
  /** Shorter label for tabs, if the name is long. */
  short?: string;
  /** Set once the game is playable. */
  href?: string;
};

export const casino = {
  href: "/",
  notice: {
    title: "Play money only.",
    body: "For entertainment and learning only. Virtual chips have no cash value — there are no deposits, withdrawals, real-money bets or prizes.",
  },
  planned: [
    { name: "Blackjack", blurb: "Six-deck shoe, dealer stands on all 17s, real chips on the felt and a skill rating.", href: "/blackjack" },
    { name: "Texas Hold’em", short: "Hold’em", blurb: "Cash games against smart bots. Pick your table size and stakes.", href: "/poker" },
    { name: "Roulette", blurb: "Single-zero wheel, every inside and outside bet, and the odds behind each one.", href: "/roulette" },
    { name: "Baccarat", blurb: "Player, Banker or Tie with 5% commission, plus pairs, Super Six, squeeze and scoreboard roads.", href: "/baccarat" },
    { name: "Craps", blurb: "Pass Line, Come, odds, place bets, hardways and the whole proposition box, with 3-4-5x odds.", href: "/craps" },
    { name: "Card counting trainer", short: "Counting", blurb: "Learn Hi-Lo: keep the running count, convert to a true count and size your bet, at rising speeds.", href: "/card-counting" },
  ] satisfies Table[] as Table[],
};

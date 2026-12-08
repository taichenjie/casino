/*
 * Blackjack house rules. The default table uses a common no-hole-card,
 * six-deck rule set. Kept as data so other rule variants can be added as
 * extra tables later.
 */

export type Rules = {
  id: string;
  name: string;
  /** Decks in the shoe. */
  decks: number;
  /** Reshuffle once this share of the shoe has been dealt. */
  penetration: number;
  /** Dealer draws to 16 and stands on all 17s. */
  dealerHitsSoft17: boolean;
  /** No hole card: the dealer's second card comes after players act. */
  holeCard: boolean;
  /** If the dealer makes blackjack, non-busted hands lose only the initial bet. */
  originalBetsOnly: boolean;
  blackjackPays: number;
  /** Players must hit hard totals below this. */
  mustHitBelow: number;
  /** Split up to this many hands. */
  maxHands: number;
  /** Aces split once, one card each. */
  splitAcesOnce: boolean;
  doubleAfterSplit: boolean;
  /** Surrender for half, except against a dealer Ace, before any extra cards. */
  surrender: "none" | "notVsAce";
  insurancePays: number;
  sideBets: { playerPair: number; under13: number; over13: number };
};

export const STANDARD: Rules = {
  id: "standard",
  name: "Standard",
  decks: 6,
  penetration: 0.75,
  dealerHitsSoft17: false,
  holeCard: false,
  originalBetsOnly: true,
  blackjackPays: 1.5,
  mustHitBelow: 12,
  maxHands: 4,
  splitAcesOnce: true,
  doubleAfterSplit: true,
  surrender: "notVsAce",
  insurancePays: 2,
  sideBets: { playerPair: 11, under13: 1, over13: 1 },
};

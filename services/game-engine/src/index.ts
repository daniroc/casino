export const supportedGames = ['roulette', 'blackjack', 'race', 'slot'] as const;
export type SupportedGame = (typeof supportedGames)[number];

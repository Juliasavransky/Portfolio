/** The bottles beside the cauldron, in order. A feeling changes the look of the opening screen. */
export const FEELINGS = ['calm', 'bold', 'touching', 'sacred', 'unsure'] as const;
export type Feeling = (typeof FEELINGS)[number];

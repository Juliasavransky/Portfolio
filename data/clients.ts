import type { Lang } from '@/lib/i18n';

export type Client = { name: Record<Lang, string>; logo: string; width: number; height: number };

/** The clients' own logo files, on the home page. */
export const clients: Client[] = [
  {
    name: { en: 'Mati Mor', he: 'מתי מור' },
    logo: '/images/clients/mati-mor.webp',
    width: 703,
    height: 240,
  },
  {
    name: { en: 'Keren Slabodnik Kaner, parent coaching', he: 'קרן סלבודניק קנר, הורות מעצימה' },
    logo: '/images/clients/keren.webp',
    width: 321,
    height: 320,
  },
  {
    name: { en: 'City of Bat Yam', he: 'עיריית בת ים' },
    logo: '/images/clients/bat-yam.webp',
    width: 210,
    height: 320,
  },
  {
    name: { en: 'Something good is happening in Bat Yam', he: 'משהו טוב קורה בבת ים' },
    logo: '/images/clients/bat-yam-slogan.webp',
    width: 257,
    height: 174,
  },
  {
    name: { en: 'Havaya Gems', he: "הוויה ג'מס" },
    logo: '/images/clients/havaya-gems.webp',
    width: 397,
    height: 395,
  },
  {
    name: { en: 'Grace Couture', he: 'גרייס קוטייור' },
    logo: '/images/clients/grace-couture.webp',
    width: 424,
    height: 222,
  },
  {
    name: { en: 'Kahilut', he: 'קהילו"ט' },
    logo: '/images/clients/kahilut.svg',
    width: 220,
    height: 260,
  },
  {
    name: { en: 'T.I.M., Time Is Money', he: 'טים, זמן זה כסף' },
    logo: '/images/clients/tim.svg',
    width: 83,
    height: 71,
  },
];

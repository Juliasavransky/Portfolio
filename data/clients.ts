import type { Lang } from '@/lib/i18n';

export type Client = {
  name: Record<Lang, string>;
  logo: string;
  /** The site that Julia built for the client. */
  url?: string;
  width: number;
  height: number;
};

/** The clients' own logo files, on the home page. */
export const clients: Client[] = [
  {
    name: { en: 'Mati Mor', he: 'מתי מור' },
    logo: '/images/clients/mati-mor.webp',
    url: 'https://mate-workshop.vercel.app/',
    width: 703,
    height: 240,
  },
  {
    name: { en: 'Keren Slabodnik Kaner, parent coaching', he: 'קרן סלבודניק קנר, הורות מעצימה' },
    logo: '/images/clients/keren.webp',
    url: 'https://www.parentwithkeren.com/',
    width: 321,
    height: 320,
  },
  {
    name: { en: 'City of Bat Yam', he: 'עיריית בת ים' },
    logo: '/images/clients/bat-yam.webp',
    url: 'https://flipbook-bat-yam-nzaz.vercel.app/',
    width: 210,
    height: 320,
  },
  {
    name: { en: 'Something good is happening in Bat Yam', he: 'משהו טוב קורה בבת ים' },
    logo: '/images/clients/bat-yam-slogan.webp',
    url: 'https://flipbook-bat-yam-nzaz.vercel.app/',
    width: 257,
    height: 174,
  },
  {
    name: { en: 'Havaya Gems', he: "הוויה ג'מס" },
    logo: '/images/clients/havaya-gems.webp',
    url: 'https://havaya-gems.com',
    width: 397,
    height: 395,
  },
  {
    name: { en: 'Grace Couture', he: 'גרייס קוטייור' },
    logo: '/images/clients/grace-couture.webp',
    url: 'https://grace-couture.vercel.app/',
    width: 424,
    height: 222,
  },
  {
    name: { en: 'ALUT', he: 'אלו"ט' },
    logo: '/images/clients/alut.svg',
    url: 'https://inclusive-voices.vercel.app/',
    width: 436,
    height: 210,
  },
  {
    name: { en: 'Kahilut', he: 'קהילו"ט' },
    logo: '/images/clients/kahilut.svg',
    url: 'https://inclusive-voices.vercel.app/',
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

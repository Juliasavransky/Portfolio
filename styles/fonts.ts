import localFont from 'next/font/local';
import { Amatic_SC, La_Belle_Aurore, Roboto, Rubik } from 'next/font/google';

// The text fonts of the old site. Handwriting fonts load only where they are used.

/** Hebrew body text. Draws the gender-inclusive letters (U+05C9 to U+05CC). */
const alef = localFont({ src: './fonts/AlefMultiGndr-Regular.woff', variable: '--font-he', display: 'swap' });
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '700', '900'], variable: '--font-en', display: 'swap' });
const rubik = Rubik({ subsets: ['hebrew', 'latin'], variable: '--font-title', display: 'swap' });
const laBelle = La_Belle_Aurore({ subsets: ['latin'], weight: '400', variable: '--font-tag', preload: false });
const amatic = Amatic_SC({ subsets: ['hebrew', 'latin'], weight: '700', variable: '--font-hand', preload: false });

export const fontVariables = [alef, roboto, rubik, laBelle, amatic].map((f) => f.variable).join(' ');

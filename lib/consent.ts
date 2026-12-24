import { stored } from './stored';

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Nothing is measured until the visitor agrees. "ask" shows the question. */
const consent = stored<'ask' | 'yes' | 'no'>('consent', 'ask');
export const useConsent = consent.useValue;
export const agree = () => consent.set('yes');
export const askAgain = () => consent.set('ask');

export const decline = () => {
  consent.set('no');
  const parent = location.hostname.split('.').slice(-2).join('.');
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (!name.startsWith('_ga')) continue;
    for (const domain of ['', `; domain=.${location.hostname}`, `; domain=.${parent}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
  // Google's script cannot be unloaded, so a page that already has it starts over without it.
  if ('dataLayer' in window) location.reload();
};

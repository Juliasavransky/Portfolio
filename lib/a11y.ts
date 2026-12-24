import { useSyncExternalStore } from 'react';

/**
 * Settings of the accessibility menu. They live as data attributes on <html>, which the CSS reads,
 * and in localStorage. The inline script restores them before the first paint.
 */
export const OPTIONS = ['font', 'spacing', 'contrast', 'light', 'grey', 'links', 'headings', 'focus', 'center', 'end', 'still', 'cursor', 'guide'] as const;
export type Option = (typeof OPTIONS)[number];
/** Options that replace each other. */
const RIVALS: Partial<Record<Option, Option>> = { contrast: 'light', light: 'contrast', center: 'end', end: 'center' };
export const MAX_TEXT_SIZE = 4;
const KEY = 'a11y';

export const restoreScript = `try{var s=JSON.parse(localStorage.getItem('${KEY}')),d=document.documentElement.dataset;if(s){d.text=s.text;d.a11y=s.a11y}}catch(e){}`;

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const save = (text: string, a11y: string) => {
  const { dataset } = document.documentElement;
  dataset.text = text;
  dataset.a11y = a11y;
  try {
    localStorage.setItem(KEY, JSON.stringify({ text, a11y }));
  } catch {
    // Storage can be blocked. The settings then last until the page is closed.
  }
  listeners.forEach((listener) => listener());
};

const optionString = () => document.documentElement.dataset.a11y ?? '';
const textString = () => document.documentElement.dataset.text ?? '0';

export const hasOption = (option: Option) => optionString().split(' ').includes(option);
export const toggleOption = (option: Option) =>
  save(
    textString(),
    OPTIONS.filter((item) => (item === option ? !hasOption(item) : hasOption(item) && item !== RIVALS[option])).join(' '),
  );
export const setTextSize = (size: number) => save(String(Math.min(MAX_TEXT_SIZE, Math.max(0, size))), optionString());
export const resetSettings = () => save('0', '');

export const useOptions = () => useSyncExternalStore(subscribe, optionString, () => '').split(' ');
export const useTextSize = () => Number(useSyncExternalStore(subscribe, textString, () => '0'));

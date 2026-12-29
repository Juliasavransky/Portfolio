import { hasOption } from './a11y';
import { stored } from './stored';

/** The three crystals that hide on the About, Process and Projects pages. The missing ones wait on the contact page too. Collected, they fill the slots in the header. */
export const CRYSTALS = ['star', 'bolt', 'spiral'] as const;
export type CrystalName = (typeof CRYSTALS)[number];

/** Kept on the visitor's device, because the crystals are on different pages. */
const collected = stored<CrystalName[]>('ww-collected', []);
export const useCollected = collected.useValue;

/** Seconds that the slots stay on the screen when the header itself is scrolled away. The last crystal has a link to press. */
const STAY = 2.2;
const STAY_FULL = 10;

export const isCalm = () => hasOption('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;

const wait = (seconds: number) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

const flying = new Set<CrystalName>();
let landed = 0;

/**
 * The crystal flies from its place on the page into its slot in the header (components/CrystalSlots.tsx).
 * It is outside React, so a visitor who moves to another page on the way still gets the crystal.
 */
export async function collect(name: CrystalName, picture: SVGElement) {
  if (flying.has(name) || collected.get().includes(name)) return;
  flying.add(name);
  const calm = isCalm();
  const tray = document.querySelector<HTMLElement>('[data-tray]');
  const slot = tray?.querySelector<HTMLElement>(`[data-slot='${name}']`);
  if (tray && slot) {
    const header = tray.parentElement!.getBoundingClientRect();
    if (tray.dataset.out || header.top < 0) tray.dataset.out = 'in';
    // While the tray slides in, its place comes from the layout and not from where it is right now.
    const { left, top } = tray.dataset.out
      ? { left: tray.offsetLeft + slot.offsetLeft, top: tray.offsetTop + slot.offsetTop }
      : slot.getBoundingClientRect();
    if (!calm) await fly(picture, { left, top, size: slot.offsetWidth });
  }
  collected.set([...collected.get(), name]);
  flying.delete(name);

  const mine = ++landed;
  // On the contact page the gift itself is in front of the visitor, so the slots need not stay.
  const stays = collected.get().length === CRYSTALS.length && !document.getElementById('gift');
  await wait(stays ? STAY_FULL : STAY);
  while (tray?.matches(':hover, :focus-within')) await wait(1);
  if (!tray?.dataset.out || mine !== landed || flying.size) return;
  tray.dataset.out = 'leaving';
  await wait(calm ? 0 : 0.3);
  if (tray.dataset.out === 'leaving') delete tray.dataset.out;
}

/** Up with a small jump, then in a curve with one turn, down to the size of the slot. */
async function fly(picture: SVGElement, to: { left: number; top: number; size: number }) {
  const from = picture.getBoundingClientRect();
  const flyer = picture.cloneNode(true) as SVGElement;
  flyer.removeAttribute('class');
  Object.assign(flyer.style, {
    position: 'fixed',
    zIndex: '45',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    pointerEvents: 'none',
  });
  document.body.append(flyer);
  picture.style.visibility = 'hidden';
  const end = {
    x: to.left + to.size / 2 - from.left - from.width / 2,
    y: to.top + to.size / 2 - from.top - from.height / 2,
    scale: to.size / from.width,
  };
  const STEPS = 24;
  const curve = Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    // The turn of the curve is below the slot, so the crystal comes into it from underneath.
    const x = 2 * t * (1 - t) * end.x * 0.95 + t * t * end.x;
    const y = -24 * (1 - t) + 2 * t * (1 - t) * end.y * 0.25 + t * t * end.y;
    return { offset: 0.2 + 0.8 * t, transform: `translate(${x}px, ${y}px) rotate(${360 * t}deg) scale(${1.3 + (end.scale - 1.3) * t})` };
  });
  const flight = flyer.animate([{ offset: 0, transform: 'none' }, ...curve], { duration: 1300, easing: 'cubic-bezier(0.45, 0, 0.4, 1)', fill: 'forwards' });
  await flight.finished.catch(() => {});
  flyer.remove();
}

const hinted = new Set<CrystalName>();

/** True only once per crystal in each visit, so the arrow does not nag. */
export function hintOnce(name: CrystalName) {
  const key = `ww-hint-${name}`;
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, '1');
  } catch {
    // Storage can be blocked. Then the page remembers until it is closed.
  }
  if (hinted.has(name)) return false;
  hinted.add(name);
  return true;
}

/** Forgets the crystals, the arrows and the coupon, and opens the About page as on a first visit. */
export function startOver(lang: string) {
  try {
    ['ww-collected', 'ww-coupon'].forEach((key) => localStorage.removeItem(key));
    CRYSTALS.forEach((name) => sessionStorage.removeItem(`ww-hint-${name}`));
  } catch {
    // Storage can be blocked. Loading the page again is enough then.
  }
  location.replace(`/${lang}/about`);
}

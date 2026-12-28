import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';

/**
 * Coupon codes that carry their own date and signature, so no list of them is kept anywhere.
 * This stops invented codes and changed dates. It does not stop sharing a code, playing twice,
 * or asking the server for a code without playing.
 */
export const COUPON_DAYS = 60;

const DAY = 86_400_000;
const START = Date.UTC(2026, 0, 1);
/** No letters that look like digits, so a code can be read aloud or copied by hand. */
const LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const SHAPE = /^(WW|TEST)([0-9A-HJKMNP-TV-Z]{3})([0-9A-HJKMNP-TV-Z]{4})([0-9A-HJKMNP-TV-Z]{6})$/;

/** Without a key of its own, a preview gives codes that say TEST. Production gives none. */
function currentKey() {
  const secret = process.env.COUPON_SECRET;
  if (secret) return { prefix: 'WW', secret };
  return process.env.VERCEL_ENV === 'production' ? null : { prefix: 'TEST', secret: 'only for trying the game' };
}

function toLetters(n: number, length: number) {
  let text = '';
  for (let i = 0; i < length; i++) {
    text = LETTERS[n % 32] + text;
    n = Math.floor(n / 32);
  }
  return text;
}
const toNumber = (text: string) => [...text].reduce((n, letter) => n * 32 + LETTERS.indexOf(letter), 0);

const sign = (text: string, secret: string) =>
  toLetters(createHmac('sha256', secret).update(text).digest().readUInt32BE(0) % 32 ** 6, 6);

/** The last day of a code, as YYYY-MM-DD. */
const lastDay = (day: number) => new Date(START + (day + COUPON_DAYS) * DAY).toISOString().slice(0, 10);
const today = () => Math.floor((Date.now() - START) / DAY);

export type Coupon = { code: string; until: string };
export type CouponCheck = { status: 'good' | 'late' | 'test' | 'unknown'; until?: string };

export function newCoupon(): Coupon | null {
  const key = currentKey();
  if (!key) return null;
  const day = today();
  const [date, random] = [toLetters(day, 3), toLetters(randomInt(32 ** 4), 4)];
  return {
    code: [key.prefix, date, random, sign(key.prefix + date + random, key.secret)].join('-'),
    until: lastDay(day),
  };
}

export function checkCoupon(text: string): CouponCheck {
  const key = currentKey();
  const parts = text.toUpperCase().replace(/[^0-9A-Z]/g, '').match(SHAPE);
  if (!key || !parts) return { status: 'unknown' };
  const [, prefix, date, random, signature] = parts;
  const expected = sign(prefix + date + random, key.secret);
  if (prefix !== key.prefix || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return { status: 'unknown' };
  const day = toNumber(date);
  const until = lastDay(day);
  if (prefix === 'TEST') return { status: 'test', until };
  return { status: today() > day + COUPON_DAYS ? 'late' : 'good', until };
}

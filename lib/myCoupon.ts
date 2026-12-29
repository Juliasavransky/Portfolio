import { stored } from './stored';

/** One code for everyone, as Julia decided. To replace it, change this line. A code already given is Julia's to honor. */
export const COUPON_CODE = 'KESEM10';
/** Written also in `couponTerms` in i18n/. */
const COUPON_DAYS = 60;

type Coupon = { until: string; scratched?: boolean; sent?: boolean };

/** When this visitor's coupon ends, and what they did with it. Only on their device. */
export const myCoupon = stored<Coupon | null>('ww-coupon', null);

/** The days count from the first time that the gift is opened. */
export function startCoupon() {
  if (!myCoupon.get()) myCoupon.set({ until: new Date(Date.now() + COUPON_DAYS * 86_400_000).toISOString().slice(0, 10) });
}

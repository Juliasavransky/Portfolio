import type { Coupon } from './coupon';
import { stored } from './stored';

/** The visitor keeps one code, also after coming back. Only on their device. */
export const myCoupon = stored<(Coupon & { scratched?: boolean; sent?: boolean }) | null>('ww-coupon', null);

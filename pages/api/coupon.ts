import type { NextApiRequest, NextApiResponse } from 'next';
import { checkCoupon, type Coupon, type CouponCheck, newCoupon } from '@/lib/coupon';

/** POST gives a new code to whoever opened the hut. GET ?code= says if a code is real, for pages/coupon-check.tsx. */
export default function handler(req: NextApiRequest, res: NextApiResponse<Coupon | CouponCheck | { message: string }>) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.status(200).json(checkCoupon(String(req.query.code ?? '').slice(0, 60)));
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });
  const coupon = newCoupon();
  return coupon ? res.status(200).json(coupon) : res.status(503).json({ message: 'No coupons now' });
}

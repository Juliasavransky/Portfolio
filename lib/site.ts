// The bare domain redirects to www, so canonical URLs use www.
export const SITE_URL = 'https://www.webwitch.click';
/** Opens a chat with the first line already written. */
export const whatsappUrl = (text: string) => `https://wa.me/972544772571?text=${encodeURIComponent(text)}`;
export const PHONE = { label: '054-477-2571', url: 'tel:+972544772571' };
/** The only place to change the address: it shows on the site, and the contact form sends to it. */
export const EMAIL = 'savranskyj@gmail.com';

/** Julia's Google Calendar booking page. While it is empty, the site shows nothing about booking. */
export const BOOKING_URL: string = 'https://calendar.app.google/BDgcx5WXcuFc96b2A';

/** The same booking page, by the long address that Google allows inside a frame. Change both together. */
export const BOOKING_EMBED_URL: string =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0YmRmync2eMoxi_lsQAxioMcqrakST1IcWgA2MQHjjWZlOoiMCLXeQ2a79OofAgfrFQFMcfcj6?gv=true';

export const SOCIAL = [
  { name: 'Facebook', url: 'https://www.facebook.com/julia.savransky' },
  { name: 'Instagram', url: 'https://www.instagram.com/savranskyperl/' },
];

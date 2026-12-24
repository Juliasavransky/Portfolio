// The bare domain redirects to www, so canonical URLs use www.
export const SITE_URL = 'https://www.webwitch.click';
export const WHATSAPP_URL = 'https://wa.me/972544772571';

// Waiting for the page addresses from Julia. A network with no address does not show.
const networks = [
  { name: 'Facebook', url: '' },
  { name: 'Instagram', url: '' },
];
export const SOCIAL = networks.filter(({ url }) => url);

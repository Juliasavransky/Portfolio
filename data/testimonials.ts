import type { Lang } from '@/lib/i18n';

type Localized = Record<Lang, string>;
export type Testimonial = { quote: Localized; name: Localized; business: Localized };

// Real words from real clients only. While this is empty, previews show marked
// placeholders and production shows no testimonials section at all.
export const testimonials: Testimonial[] = [];

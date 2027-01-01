import type { Lang } from '@/lib/i18n';

type Localized = Record<Lang, string>;
export type Testimonial = {
  id: string;
  name: Localized;
  role: Localized | null;
  photo: string | null;
  /** WhatsApp screenshot, cropped to the client's message. Words from elsewhere have none and show as text only. */
  image: { src: string; width: number; height: number } | null;
  /** The whole message as written. It is the text alternative of the screenshot. */
  message: string;
  /** Exact words from the message, shortened. The English is a translation. */
  quote: Localized;
};

// Only clients who agreed to publication. This repository is public.
export const testimonials: Testimonial[] = [
  {
    id: 'mati',
    name: { he: 'מתי מור', en: 'Mati Mor' },
    role: { he: 'נומרולוגית', en: 'Numerologist' },
    photo: '/images/testimonials/mati-photo.webp',
    image: { src: '/images/testimonials/mati.webp', width: 810, height: 857 },
    message:
      'יוליה יקרה, מזה שנה וחצי שאנחנו יחד עם דף הנחיתה שלי ואני עוצרת להגיד שוב תודה. ראשית על העבודה מולך. המקצועיות והשירות והנועם. שנית, המחמאות שאני מקבלת על הדף בכל פעם מחדש מחממות את הלב. אין ספק שאת בית בטוח עבורי בנושא. תודה רבה. בקרוב נבנה כבר את הדף הבא 😉🥰',
    quote: {
      he: 'המחמאות שאני מקבלת על הדף בכל פעם מחדש מחממות את הלב.',
      en: 'The compliments I get on the page warm my heart every single time.',
    },
  },
  {
    id: 'orly',
    name: { he: 'אור-לי', en: 'Or-Li' },
    role: { he: 'עובדת סוציאלית, מנהלת שותפה בקהילו"ט', en: 'Social worker, co-manager at Kahilut' },
    photo: '/images/testimonials/orly-photo.webp',
    image: { src: '/images/testimonials/orly.webp', width: 810, height: 446 },
    message:
      'יוליה יקרה! המון תודה על האתר המושלם שבנית לקהילוט! תהליך העבודה היה קשוב ומקצועי כל כך- והתוצאה, פשוט מושלמת! איזה כיף שיצא לנו לעבוד איתך.',
    quote: {
      he: 'תהליך העבודה היה קשוב ומקצועי כל כך- והתוצאה, פשוט מושלמת!',
      en: 'The process was so attentive and professional, and the result is simply perfect!',
    },
  },
  {
    id: 'gemma',
    name: { he: "ג'מה", en: 'Gemma' },
    role: null,
    photo: '/images/testimonials/gemma-photo.webp',
    image: { src: '/images/testimonials/gemma.webp', width: 810, height: 1092 },
    message:
      'יוליה יקירתי🤍 אני רוצה שתדעי כמה אני מוקירה את האתר שבנית לי. האתר הזה הוא חלום שהתגשם, ואת היית הראשונה שלקחה אותו ברצינות ועזרה לו לצאת לעולם. הקשבת לי גם כשדיברתי בתחושות ולא במילים טכניות 😅, היית סבלנית ונעימה בכל שלב, ובנית לי בסיס שאני ממשיכה לצמוח ממנו כל יום. יש לך לב טוב וידיים מוכשרות, וזה שילוב שלא מוצאים כל יום. ממליצה עלייך בכל מקום ולכל מי שרק שואלת, ומאחלת לך שתמשיכי להביא את האור שלך לעוד הרבה נשים ✨ חיבוק ענק, ג׳מה',
    quote: {
      he: 'האתר הזה הוא חלום שהתגשם, ואת היית הראשונה שלקחה אותו ברצינות ועזרה לו לצאת לעולם.',
      en: 'This site is a dream come true, and you were the first to take it seriously and help it go out into the world.',
    },
  },
  {
    id: 'keren',
    name: { he: 'קרן', en: 'Keren' },
    role: { he: 'מדריכת הורים', en: 'Parent coach' },
    photo: null,
    image: { src: '/images/testimonials/keren.webp', width: 810, height: 536 },
    message:
      'יוליה תקשיבי, אני יושבת עכשיו לערוך את הדף של הסדנה ואני פשוט נפעמת מכמה שזה בול! אני כל כך שמחה שלקחתי אותך לבנות לי את האתר. אני מרוצה בטירוף!!! הכל מתאים לי כמו כפפה ליד, עשית כל מה שאפשר כדי שהעריכה תהיה לי קלה ואינטואיטיבית. פשוט אין עלייך!!! את שווה כל שקל בחיי!',
    quote: {
      he: 'הכל מתאים לי כמו כפפה ליד, עשית כל מה שאפשר כדי שהעריכה תהיה לי קלה ואינטואיטיבית.',
      en: 'It all fits me like a glove. You did everything you could to make editing easy and intuitive for me.',
    },
  },
  {
    // A comment on Julia's Instagram post, 2027-01-01. Words only, so it shows as text.
    id: 'mati-instagram',
    name: { he: 'מתי מור', en: 'Mati Mor' },
    role: { he: 'נומרולוגית', en: 'Numerologist' },
    photo: null,
    image: null,
    message: 'אנחנו כבר יחד מזה זמן ואת ממש מקצועית ואלופה🙌❤️',
    quote: {
      he: 'אנחנו כבר יחד מזה זמן ואת ממש מקצועית ואלופה',
      en: 'We have been together for a while now, and you are truly professional and a champion',
    },
  },
  {
    // A comment on Julia's Instagram post, 2027-01-01. Words only, so it shows as text.
    id: 'havaya',
    name: { he: 'Havaya Gems', en: 'Havaya Gems' },
    role: { he: 'חנות קריסטלים', en: 'Crystal shop' },
    photo: null,
    image: null,
    message: 'מספר אחת🙌 יוליה את נכס לבעלי עסקים❤️❤️❤️❤️',
    quote: {
      he: 'מספר אחת, יוליה את נכס לבעלי עסקים',
      en: 'Number one, Yulia, you are an asset to business owners',
    },
  },
  {
    // A comment on Julia's Facebook post, 2027-01-01. Words only, so it shows as text.
    id: 'orly-facebook',
    name: { he: 'Or-ly Katzir Ben-shlush', en: 'Or-ly Katzir Ben-shlush' },
    role: null,
    photo: null,
    image: null,
    message:
      'יוליה המדהימה, עשית עבודה מעולה עם הפרויקט שלנו, מקצועית נטו וסופר מוכשרת! ממליצה בחום ומודה לך מקרב לב.',
    quote: {
      he: 'יוליה המדהימה, עשית עבודה מעולה עם הפרויקט שלנו, מקצועית נטו וסופר מוכשרת! ממליצה בחום ומודה לך מקרב לב.',
      en: 'Amazing Yulia, you did an excellent job on our project, truly professional and super talented! I warmly recommend you and thank you from the bottom of my heart.',
    },
  },
];

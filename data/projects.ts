import type { Lang } from '@/lib/i18n';

type Localized = Record<Lang, string>;
/** In the order of the filter. Names are in i18n (projects.categories). */
export const CATEGORIES = ['site', 'shop', 'app'] as const;
export type Category = (typeof CATEGORIES)[number];
export type Project = {
  /** A project can be in more than one. */
  categories: Category[];
  url: string;
  img: string;
  /** What the picture shows, for screen readers and Google Images. The project's name stands next to it. */
  alt: Localized;
  name: Localized;
  summary: Localized;
};

// In the order that Julia chose.
export const projects: Project[] = [
  {
    categories: ['site'],
    url: "https://www.parentwithkeren.com/",
    img: "/images/kerenSite.jpg",
    alt: {
      en: "Keren's home page: her photo on a green watercolour splash",
      he: "דף הבית של קרן: תמונה שלה על כתם צבעי מים ירוק"
    },
    name: {
      en: "Keren Slabodnik Kaner: Parent Coaching",
      he: "קרן סלבודניק קנר: הורות מעצימה"
    },
    summary: {
      en: "Coaching, workshops and tips for parents of little ones. A calm site for days that aren't. 🌱",
      he: "ליווי, סדנאות וטיפים להורים בגיל הרך. אתר רגוע, לימים שפחות. 🌱"
    }
  },
  {
    categories: ['site'],
    url: "https://inclusive-voices.vercel.app/",
    img: "/images/inclusiveVoices.jpg",
    alt: {
      en: "A workshop page for teachers, with colourful drawn characters",
      he: "דף סדנה למורים, עם דמויות צבעוניות מצוירות"
    },
    name: {
      en: "Inclusive Voices",
      he: "קולות כוללניים"
    },
    summary: {
      en: "A cause that needed to be felt, not just explained. Built to move teachers to action. 🌿",
      he: "מסר שהיה צריך להרגש, לא רק להיקרא. בנוי לגרום למורים לפעול. 🌿"
    }
  },
  {
    categories: ['app', 'site'],
    url: "https://flipbook-bat-yam-nzaz.vercel.app/",
    img: "/images/batYamBooklet.jpg",
    alt: {
      en: "The cover of the digital booklet, with a drawing of a family",
      he: "כריכת החוברת הדיגיטלית, עם איור של משפחה"
    },
    name: {
      en: "City of Bat Yam: Family Rights Booklet",
      he: "עיריית בת ים: חוברת זכויות למשפחה"
    },
    summary: {
      en: "Rights for families of children with special needs. A digital book whose pages really turn. 📖",
      he: "זכויות למשפחות של ילדים עם צרכים מיוחדים. ספר דיגיטלי שבאמת מדפדפים בו. 📖"
    }
  },
  {
    categories: ['shop'],
    url: "https://havaya-gems.com",
    img: "/images/havayaGems.jpg",
    alt: {
      en: "The shop's home page, with crystals and dried flowers",
      he: "דף הבית של החנות, עם קריסטלים ופרחים יבשים"
    },
    name: {
      en: "Havaya Gems",
      he: "הוויה ג'מס"
    },
    summary: {
      en: "A spiritual shop that needed to feel as sacred online as it does in person. We built exactly that. 🔮",
      he: "חנות רוחנית שהייתה צריכה להרגיש קדושה גם ברשת. בנינו בדיוק את זה. 🔮"
    }
  },
  {
    categories: ['site'],
    url: "https://mate-workshop.vercel.app/",
    img: "/images/matiMorWorkshop.jpg",
    alt: {
      en: "A workshop landing page, with Mati's photo and the next date",
      he: "דף נחיתה לסדנה, עם תמונה של מתי ומועד הסדנה הקרובה"
    },
    name: {
      en: "Mati Mor: Numerology Workshops",
      he: "מתי מור: סדנאות נומרולוגיה"
    },
    summary: {
      en: "A workshop page that does the selling before Mati picks up the phone. 🔢",
      he: "דף שמוכר את הסדנאות לפני שמתי בכלל הרימה טלפון. 🔢"
    }
  },
  {
    categories: ['site'],
    url: "https://grace-couture.vercel.app/",
    img: "/images/graceCouture.jpg",
    alt: {
      en: "A dressmaker's home page in French, over a colourful fabric",
      he: "דף הבית של תופרת, על רקע בד צבעוני, בצרפתית"
    },
    name: {
      en: "Grace Couture",
      he: "גרייס קוטייור"
    },
    summary: {
      en: "Parisian atelier energy on a screen. Design-forward and built to impress before a single word is read. 🪡",
      he: "אנרגיית מתפרה פריזאית על מסך. עיצוב שמרשים לפני שקוראים מילה. 🪡"
    }
  },
  {
    categories: ['app'],
    url: "https://juliasavransky.github.io/Pokemon-cards-memory-game/",
    img: "/images/pokemonGame.jpg",
    alt: {
      en: "The game board, with pairs of Pokémon cards",
      he: "לוח המשחק, עם זוגות של קלפי פוקימון"
    },
    name: {
      en: "Pokémon Challenge",
      he: "משחק זיכרון פוקימון"
    },
    summary: {
      en: "560 characters, infinite rounds, zero boredom. A memory game that actually hooks you. 🔥",
      he: "560 דמויות, שלבים אינסופיים, אפס שעמום. משחק זיכרון שבאמת ממכר. 🔥"
    }
  },
  {
    categories: ['site'],
    url: "https://mati-mor-event.vercel.app/",
    img: "/images/matiMorEvent.jpg",
    alt: {
      en: "A landing page for a numerology evening, with Mati's photo",
      he: "דף נחיתה לערב נומרולוגיה, עם תמונה של מתי"
    },
    name: {
      en: "Mati Mor: Life Journey Event",
      he: "מתי מור: מסע חיי"
    },
    summary: {
      en: "A one-page site built to sell out an intimate numerology event. Emotional, clean, and conversion-first. ✨",
      he: "דף נחיתה שמכר ערב נומרולוגיה אינטימי: רגשי, נקי, ובנוי להמיר. ✨"
    }
  },
  {
    categories: ['app'],
    url: "https://juliasavransky.github.io/weatherApp/",
    img: "/images/wether2.jpg",
    alt: {
      en: "A screen with the weather in Tel Aviv and the days ahead",
      he: "מסך עם מזג האוויר בתל אביב ותחזית לימים הבאים"
    },
    name: {
      en: "Weather App",
      he: "אפליקציית מזג אוויר"
    },
    summary: {
      en: "5-day forecast, any city on Earth. Clean UI, real data, zero clutter. ☀️",
      he: "תחזית 5 ימים, כל עיר בעולם. ממשק נקי, נתונים אמיתיים, בלי רעש. ☀️"
    }
  },
  {
    categories: ['app'],
    url: "https://juliasavransky.github.io/Simon-Says---Memory-game/",
    img: "/images/simon2.jpg",
    alt: {
      en: "The round game board in four colours, with a start button",
      he: "לוח המשחק העגול, בארבעה צבעים, עם כפתור התחלה"
    },
    name: {
      en: "Simon Says",
      he: "סימון אומר"
    },
    summary: {
      en: "Classic concept, can't-stop-playing execution. ⚡",
      he: "קונספט קלאסי, ביצוע שאי אפשר להפסיק. ⚡"
    }
  },
  {
    categories: ['app', 'shop'],
    url: "https://github.com/Juliasavransky/Tim",
    img: "/images/tim2.jpg",
    alt: {
      en: "The home page of the skill swap community, with a colourful drawing",
      he: "דף הבית של קהילת החלפת הכישרונות, עם איור צבעוני"
    },
    name: {
      en: "TIM = Time Is Money",
      he: "זמן זה כסף"
    },
    summary: {
      en: "A skill-swap community where your time is the currency. No money. Just talent and goodwill. ✨",
      he: "קהילה שבה הזמן שלך הוא המטבע. בלי כסף. רק כישרון ורצון טוב. ✨"
    }
  },
  {
    categories: ['app'],
    url: "https://juliasavransky.github.io/star-wars-films/",
    img: "/images/star-wars.jpg",
    alt: {
      en: "The list of films over a starry sky",
      he: "רשימת הסרטים על רקע כוכבים"
    },
    name: {
      en: "Star Wars Recap App",
      he: "מלחמת הכוכבים"
    },
    summary: {
      en: "Pick your film, get the recap. Clean and weirdly satisfying. 🌌",
      he: "בחרי את הסרט, קבלי את הסיכום. נקי וממכר באופן מוזר. 🌌"
    }
  },
  {
    categories: ['app', 'shop'],
    url: "https://juliasavransky.github.io/FNP/#/",
    img: "/images/pass-on.jpg",
    alt: {
      en: "The app's home page, with cardboard boxes tied with string",
      he: "דף הבית של האפליקציה, עם קופסאות קרטון קשורות בחוט"
    },
    name: {
      en: "Pass On: Parent to Parent",
      he: "תעביר את זה הלאה"
    },
    summary: {
      en: "A second-hand app that feels like a community, not a marketplace. 👶♻️",
      he: "אפליקציית יד שנייה שמרגישה כמו קהילה, לא כמו שוק. 👶♻️"
    }
  }
];

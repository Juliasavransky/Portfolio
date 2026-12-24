import type { Lang } from '@/lib/i18n';

type Localized = Record<Lang, string>;
/** In the order of the filter. Names are in i18n (projects.categories). */
export const CATEGORIES = ['site', 'shop', 'app'] as const;
export type Category = (typeof CATEGORIES)[number];
export type Project = { category: Category; url: string; img: string; name: Localized; summary: Localized };

// Carried over from the old site. Julia is updating this list.
export const projects: Project[] = [
  {
    category: "site",
    url: "https://www.parentwithkeren.com/",
    img: "/images/kerenSite.jpg",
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
    category: "app",
    url: "https://flipbook-bat-yam-nzaz.vercel.app/",
    img: "/images/batYamBooklet.jpg",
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
    category: "site",
    url: "https://mati-mor-event.vercel.app/",
    img: "/images/matiMorEvent.jpg",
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
    category: "shop",
    url: "https://havaya-gems.com",
    img: "/images/havayaGems.jpg",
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
    category: "site",
    url: "https://grace-couture.vercel.app/",
    img: "/images/graceCouture.jpg",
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
    category: "site",
    url: "https://mate-workshop.vercel.app/",
    img: "/images/matiMorWorkshop.jpg",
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
    category: "site",
    url: "https://inclusive-voices.vercel.app/",
    img: "/images/inclusiveVoices.jpg",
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
    category: "app",
    url: "https://juliasavransky.github.io/Pokemon-cards-memory-game/",
    img: "/images/pokemonGame.jpg",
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
    category: "app",
    url: "https://github.com/Juliasavransky/Tim",
    img: "/images/tim2.jpg",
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
    category: "app",
    url: "https://juliasavransky.github.io/Simon-Says---Memory-game/",
    img: "/images/simon2.jpg",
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
    category: "app",
    url: "https://juliasavransky.github.io/star-wars-films/",
    img: "/images/star-wars.jpg",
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
    category: "app",
    url: "https://juliasavransky.github.io/weatherApp/",
    img: "/images/wether2.jpg",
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
    category: "app",
    url: "https://juliasavransky.github.io/FNP/#/",
    img: "/images/pass-on.jpg",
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

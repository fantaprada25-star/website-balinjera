export type BalinjeraLang = "he" | "en";

export type BalinjeraPageKey =
  | "home"
  | "about"
  | "menu"
  | "events"
  | "blog"
  | "accessibility";

export type BalinjeraFooterLine =
  | string
  | {
      href: string;
      label: string;
    };

export type BalinjeraBlogSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type BalinjeraBlogRelatedLink = {
  label: string;
  path: string;
};

export type BalinjeraBlogSource = {
  label: string;
  url: string;
};

export type BalinjeraBlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  modifiedAt: string;
  // Post linked under "Further reading" (same slug in HE and EN).
  relatedSlug: string;
  body: readonly BalinjeraBlogSection[];
  relatedLink: BalinjeraBlogRelatedLink;
  // External references listed under "Sources" and cited in the BlogPosting schema.
  sources?: readonly BalinjeraBlogSource[];
};

export type BalinjeraSeoPageMeta = {
  title: string;
  description: string;
};

export type BalinjeraSeoCopy = {
  pages: Record<BalinjeraPageKey, BalinjeraSeoPageMeta>;
  blogArticleTitleSuffix: string;
};

export type BalinjeraMenuItem = {
  name: string;
  description?: string;
  price: string;
};

export type BalinjeraMenuSection = {
  title: string;
  items: readonly BalinjeraMenuItem[];
};

export const BALINJERA_ORDER_HREF =
  "https://wolt.com/he/isr/tel-aviv/restaurant/balinjera";
export const BALINJERA_INSTAGRAM_HREF =
  "https://www.instagram.com/ethiopianfoodrestaurant/";
export const BALINJERA_FACEBOOK_HREF =
  "https://www.facebook.com/Traditional.Ethiopian.Cuisine/?locale=he_IL";
export const BALINJERA_TRIPADVISOR_HREF =
  "https://www.tripadvisor.com/Restaurant_Review-g293984-d8822362-Reviews-Balinjera-Tel_Aviv_Tel_Aviv_District.html";
// Public list of Google reviews for the place (not a directions link).
export const BALINJERA_GOOGLE_REVIEWS_HREF =
  "https://search.google.com/local/reviews?placeid=ChIJkS1XOoRMHRURRyqhiUCrnxE";
// Opens Google's own review form for the place (same place id as above).
export const BALINJERA_GOOGLE_WRITE_REVIEW_HREF =
  "https://search.google.com/local/writereview?placeid=ChIJkS1XOoRMHRURRyqhiUCrnxE";
// Press coverage listed on the About page. Summaries live in
// balinjeraCopy[lang].aboutPage.press.summaries, keyed by id (same keys in HE and EN).
export type BalinjeraPressMention = {
  id: string;
  outlet: string;
  // "YYYY-MM", or null when the outlet shows no date.
  date: string | null;
  sourceLang: BalinjeraLang;
  url: string;
};

export const BALINJERA_PRESS_MENTIONS = [
  { id: "rest-sigd-2026", outlet: "Rest", date: "2026-11", sourceLang: "he", url: "https://www.rest.co.il/magazine/foodnews/31514/" },
  { id: "jns-2026", outlet: "JNS", date: "2026-07", sourceLang: "en", url: "https://www.jns.org/feature/hidden-communities-share-their-jewish-heritage-through-food" },
  { id: "ynet-2025", outlet: "Ynet", date: "2025-10", sourceLang: "he", url: "https://www.ynet.co.il/food/article/yokra14511013" },
  { id: "hadassah-2025", outlet: "Hadassah Magazine", date: "2025-02", sourceLang: "en", url: "https://www.hadassahmagazine.org/2025/02/20/israels-ethiopian-culinary-luminaries/" },
  { id: "travel-insighter-2024", outlet: "Travel Insighter", date: "2024-03", sourceLang: "en", url: "https://travelinsighter.com/best-restaurants-carmel-market-kerem-hateimanim-tel-aviv/" },
  { id: "timeout-vegan-2023", outlet: "Time Out Israel", date: "2023-03", sourceLang: "en", url: "https://www.timeout.com/israel/restaurants/the-best-vegan-restaurants-in-tel-aviv" },
  { id: "jpost-2022", outlet: "The Jerusalem Post", date: "2022-12", sourceLang: "en", url: "https://www.jpost.com/food-recipes/article-723818" },
  { id: "israel21c-2022", outlet: "ISRAEL21c", date: "2022-02", sourceLang: "en", url: "https://archive.israel21c.org/spice-up-your-life-10-best-ethiopian-eateries-in-israel/" },
  { id: "timeout-sigd-2021", outlet: "Time Out תל אביב", date: "2021-11", sourceLang: "he", url: "https://timeout.co.il/%D7%9E%D7%A1%D7%A2%D7%93%D7%95%D7%AA-%D7%90%D7%AA%D7%99%D7%95%D7%A4%D7%99%D7%95%D7%AA-%D7%A8%D7%A9%D7%99%D7%9E%D7%94/" },
  { id: "ynet-2021", outlet: "Ynet", date: "2021-10", sourceLang: "he", url: "https://www.ynet.co.il/food/foodnews/article/sy11ebcwsk" },
  { id: "taste-2018", outlet: "TASTE", date: "2018-11", sourceLang: "en", url: "https://tastecooking.com/bless-the-dabo/" },
  { id: "mako-2015", outlet: "Mako", date: "2015-11", sourceLang: "he", url: "https://www.mako.co.il/food-restaurants/restaurant-news/Article-0df08e2a407e051006.htm" },
  { id: "timeout-2015", outlet: "Time Out תל אביב", date: "2015-10", sourceLang: "he", url: "https://timeout.co.il/%D7%9E%D7%97%D7%90%D7%95-%D7%98%D7%A3-%D7%9E%D7%A1%D7%A2%D7%93%D7%AA-%D7%A9%D7%A3-%D7%90%D7%AA%D7%99%D7%95%D7%A4%D7%99%D7%AA-%D7%A8%D7%90%D7%A9%D7%95%D7%A0%D7%94-%D7%AA%D7%99%D7%A4%D7%AA%D7%97-%D7%91/" },
  { id: "secret-tel-aviv", outlet: "Secret Tel Aviv", date: null, sourceLang: "en", url: "https://www.secrettelaviv.com/best/tags/best-restaurants/balinjera" },
  { id: "asif", outlet: "אסיף / Asif", date: null, sourceLang: "en", url: "https://asif.org/en/restaurants/balinjera/" },
] as const satisfies readonly BalinjeraPressMention[];

export type BalinjeraPressId = (typeof BALINJERA_PRESS_MENTIONS)[number]["id"];
// Google reviews shown in the home carousel. Excerpts of real public reviews,
// cut but never reworded, first name + initial only, never translated.
// Averages, counts and reviews are read on the public platform pages; refresh
// them each monthly cycle. Never mark them up as Review/AggregateRating.
export const BALINJERA_REVIEW_PLATFORMS = {
  google: {
    name: "Google",
    rating: 4.7,
    count: 1589,
    href: BALINJERA_GOOGLE_REVIEWS_HREF,
    checkedAt: "2026-12-28",
  },
  tripadvisor: {
    name: "Tripadvisor",
    rating: 4.7,
    // Rounded down, shown with a "+".
    countFloor: 170,
    href: BALINJERA_TRIPADVISOR_HREF,
    checkedAt: "2026-12-15",
  },
} as const;

export type BalinjeraReview = {
  author: string;
  year: string;
  rating: 4 | 5;
  text: string;
};

export const BALINJERA_REVIEWS: Record<BalinjeraLang, readonly BalinjeraReview[]> = {
  he: [
    { author: "Sigal S.", year: "2026", rating: 5, text: "בית אוכל מתוק, צנוע ואוטנטי. אני אוהבת להתנסות בכמה שיותר טעמים." },
    { author: "David B.", year: "2026", rating: 5, text: "וואו פשוט וואו, האוכל היה כל כך טעים ומשביע אני חזרתי כבר שלושה פעמים…" },
    { author: "Elad C.", year: "2026", rating: 5, text: "היה טעים, פיקנטי אבל לא חריף מדי, ומשביע. מקום קטן ואינטימי עם צוות מקסים" },
    { author: "Sofia", year: "2026", rating: 5, text: "אוכל אתיופי אותנטי ומאוד טעים!!! אווירה במקום נעימה ! ממליצה בחום" },
    { author: "Moty A.", year: "2026", rating: 5, text: "המנה הטבעונית הייתה מעולה, תבשילים מטובלים ומיוחדים עם אינג׳ירה חמצמצה כמו שרק המטבח האתיופי יודע להכין." },
    { author: "Rinat S.", year: "2026", rating: 5, text: "…בלב תל אביב מסעדה קטנה מלאה אור ואהבה ובעיקר אוכל טעים ומזין…" },
    { author: "Yosef Y.", year: "2026", rating: 5, text: "האוכל במקום היה מצויין, האווירה במקום מאוד מסורתית…" },
    { author: "כוכי י.", year: "2026", rating: 5, text: "וואו מקום מקסים אווירה טובה מוסיקה רגועה וכייפית…" },
    { author: "Amir N.", year: "2026", rating: 5, text: "מסעדה ביתית נעימה וטעימה, שירות מצוין…" },
  ],
  en: [
    { author: "Haninah L.", year: "2026", rating: 5, text: "…Balinjera is a great stand-out. The food is fresh and the atmosphere is cozy and cheerful." },
    { author: "Brian A.", year: "2026", rating: 5, text: "Best of the best! My first time trying Ethiopian and I left completely obsessed." },
    { author: "Shani G.", year: "2026", rating: 5, text: "The food is so good and the service is spectacular! Will definitely go again." },
    { author: "Oscar H.", year: "2026", rating: 5, text: "Delicious. So different. My first time eating Ethiopian food. Loved that it was kosher. Highly recommend." },
    { author: "Julia D.", year: "2026", rating: 5, text: "balinjera is a must-visit every time we’re in tel aviv!" },
    { author: "Laura", year: "2026", rating: 5, text: "A really warm place with good food, the hostess recommandations were on point and we really enjoyed our food." },
    { author: "Lynne B.", year: "2026", rating: 5, text: "Freshly made with love. Great atmosphere." },
    { author: "Leo S.", year: "2026", rating: 5, text: "Very cute restaurant" },
    { author: "Patrick C.", year: "2026", rating: 5, text: "Smiling great choice of delicious food. Interesting Ethiopian beer. Will be back soon" },
  ],
};
export const BALINJERA_PHONE_DISPLAY = "03-525-2527";
export const BALINJERA_PHONE_HREF = "tel:+97235252527";
export const BALINJERA_EMAIL = "fantaprada25@gmail.com";
export const BALINJERA_ACCESSIBILITY_HREF = "/accessibility";
export const SITEKEPT_URL = "https://www.sitekept.com";

// Regular opening hours: the single source for the footer (HE + EN) and the
// Restaurant schema. Must match Google Business Profile and public/llms.txt.
export const BALINJERA_OPENING_HOURS = {
  sundayToThursday: { opens: "12:00", closes: "20:00" },
  friday: { opens: "11:00", closes: "15:00" },
} as const;

export type BalinjeraHolidayKey =
  | "roshHashanaEve"
  | "roshHashana"
  | "yomKippurEve"
  | "yomKippur"
  | "sukkotEve"
  | "sukkot"
  | "hoshanaRabba"
  | "simchatTorah"
  | "pesachEve"
  | "pesach"
  | "shavuotEve"
  | "shavuot";

export type BalinjeraSpecialHours =
  | { date: string; key: BalinjeraHolidayKey; closed: true }
  | { date: string; key: BalinjeraHolidayKey; opens: string; closes: string };

// Holiday hours CONFIRMED by the owner only (date = YYYY-MM-DD, Israel time).
// Mirror every entry in GBP → Special hours. Past dates drop out on their own.
export const BALINJERA_SPECIAL_HOURS: readonly BalinjeraSpecialHours[] = [];

const israelDateFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jerusalem",
});

// Calendar arithmetic on YYYY-MM-DD at UTC noon, so a DST change inside the
// window can never shift the last day.
function addDays(isoDate: string, days: number) {
  const date = new Date(`${isoDate}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);

  return date.toISOString().slice(0, 10);
}

export function getUpcomingSpecialHours(days: number, now = new Date()) {
  const today = israelDateFormat.format(now);
  const until = addDays(today, days);

  return BALINJERA_SPECIAL_HOURS.filter(
    (entry) => entry.date >= today && entry.date <= until
  ).sort((a, b) => a.date.localeCompare(b.date));
}

export function formatOpeningHours(hours: {
  opens: string;
  closes: string;
}) {
  return `${hours.opens}-${hours.closes}`;
}

export const languageLabels: Record<
  BalinjeraLang,
  { current: string; switchTo: string; switchLabel: string; dir: "rtl" | "ltr" }
> = {
  he: {
    current: "עברית",
    switchTo: "EN",
    switchLabel: "Switch to English",
    dir: "rtl",
  },
  en: {
    current: "English",
    switchTo: "עברית",
    switchLabel: "החלפה לעברית",
    dir: "ltr",
  },
};

export function resolveLang(value?: string | string[]): BalinjeraLang {
  const raw = Array.isArray(value) ? value[0] : value;

  return raw === "en" ? "en" : "he";
}

export function hrefWithLang(href: string, lang: BalinjeraLang) {
  const [basePath, hash] = href.split("#");
  const path = basePath || "/";

  if (lang === "he") {
    return `${path}${hash ? `#${hash}` : ""}`;
  }

  const separator = path.includes("?") ? "&" : "?";

  return `${path}${separator}lang=${lang}${hash ? `#${hash}` : ""}`;
}

export const balinjeraCopy = {
  he: {
    navLabel: "תפריט ראשי",
    menuLabel: "פתיחת תפריט",
    orderLabel: "הזמינו",
    contactLabel: "צרו קשר",
    menuCta: "תפריט",
    moreInfo: "מידע נוסף",
    orderWolt: "הזמינו דרך Wolt",
    readyTitle: ["מוכנים לאכול?", "הזמינו שולחן עכשיו!"],
    madeBy: "נבנה על ידי Sitekept",
    footerTagline: "מסעדת באלינג׳רה,\nמטבח אתיופי מסורתי",
    footerColumns: [
      {
        title: "כתובת",
        lines: ["מל״ן 4 / הכובשים 39", "תל אביב"],
      },
      {
        title: "שמרו על קשר",
        lines: [
          { label: BALINJERA_PHONE_DISPLAY, href: BALINJERA_PHONE_HREF },
          { label: BALINJERA_EMAIL, href: `mailto:${BALINJERA_EMAIL}` },
          { label: "הצהרת נגישות", href: BALINJERA_ACCESSIBILITY_HREF },
        ],
      },
      {
        id: "hours",
        title: "שעות פתיחה",
        lines: [
          "ראשון-חמישי",
          formatOpeningHours(BALINJERA_OPENING_HOURS.sundayToThursday),
          "שישי",
          formatOpeningHours(BALINJERA_OPENING_HOURS.friday),
        ],
      },
    ],
    specialHours: {
      title: "שעות פתיחה בחגים",
      closed: "סגור",
      names: {
        roshHashanaEve: "ערב ראש השנה",
        roshHashana: "ראש השנה",
        yomKippurEve: "ערב יום כיפור",
        yomKippur: "יום כיפור",
        sukkotEve: "ערב סוכות",
        sukkot: "חול המועד סוכות",
        hoshanaRabba: "הושענא רבה",
        simchatTorah: "שמחת תורה",
        pesachEve: "ערב פסח",
        pesach: "פסח",
        shavuotEve: "ערב שבועות",
        shavuot: "שבועות",
      },
    },
    follow: "עקבו אחרינו",
    quick: {
      accessibility: "אפשרויות נגישות",
      actions: "פעולות מהירות",
      wolt: "הזמנה ב-Wolt",
      whatsapp: "WhatsApp",
    },
    nav: [
      { key: "home", label: "ראשי", href: "/" },
      { key: "about", label: "אודותינו", href: "/about" },
      { key: "menu", label: "תפריט", href: "/menu" },
      { key: "events", label: "אירועים", href: "/events" },
      { key: "blog", label: "בלוג", href: "/blog" },
      { key: "order", label: "הזמינו", href: BALINJERA_ORDER_HREF },
    ],
    faqTitle: "שאלות נפוצות",
    faq: [
      {
        question: "האם באלינג׳רה כשרה?",
        answer:
          "כן. באלינג׳רה מחזיקה תעודת כשרות מהרבנות תל אביב (כשרות רגילה), ומתפקדת כמסעדה בשרית ללא מוצרי חלב במקום.",
      },
      {
        question: "האם האינג׳רה ללא גלוטן?",
        answer: "כן. האינג׳רה שלנו מוכנה טרייה מקמח טף, וטבעית ללא גלוטן.",
      },
      {
        question: "יש אפשרויות טבעוניות בתפריט?",
        answer:
          "כן. בתפריט שלנו מגוון תבשילים וצלחות טבעוניות, לצד המנות הבשריות.",
      },
      {
        question: "איך מזמינים מקום או משלוח?",
        answer: "אפשר להזמין מקום בטלפון, או להזמין משלוח דרך Wolt.",
      },
    ],
    seo: {
      pages: {
        home: {
          title: "באלינג׳רה — מסעדה אתיופית כשרה בתל אביב, ליד שוק הכרמל",
          description:
            "מסעדה אתיופית כשרה (רבנות תל אביב) בכרם התימנים, ליד שוק הכרמל: אינג׳רה טרייה מקמח טף, טיבס, דורו וואט ומגשים טבעוניים. במקום, במשלוח ב-Wolt ולאירועים.",
        },
        about: {
          title: "על באלינג׳רה — הסיפור של פאנטה והמטבח האתיופי-יהודי",
          description:
            "פאנטה, ילידת אתיופיה ועורכת דין לשעבר, חזרה למתכונים של אמה והקימה את באלינג׳רה: מטבח אתיופי-יהודי כשר בכרם התימנים, ליד שוק הכרמל בתל אביב.",
        },
        menu: {
          title: "התפריט של באלינג׳רה — טיבס, דורו וואט ומגשים טבעוניים",
          description:
            "התפריט המלא עם מחירים: מגשי אינג׳רה טבעוניים ובשריים, טיבס, דורו וואט, סיגה וואט, פירפיר ושירו. כשר, כרם התימנים, תל אביב. גם במשלוח דרך Wolt.",
        },
        events: {
          title: "אירועים וקייטרינג אתיופי בתל אביב | באלינג׳רה",
          description:
            "ימי הולדת, ארוחות צוות ומפגשי משפחה סביב מגשי אינג׳רה משותפים, בשרי או טבעוני. במסעדה הכשרה שלנו בכרם התימנים או כקייטרינג לאירוע שלכם. השאירו פרטים.",
        },
        blog: {
          title: "הבלוג של באלינג׳רה — אינג׳רה, מנות אתיופיות וכשרות",
          description:
            "מדריכים קצרים למטבח האתיופי: מה זה אינג׳רה, איך אוכלים אותה, מה זה דורו וואט וטיבס, בונה, גלוטן וכשרות, מהמטבח של באלינג׳רה בכרם התימנים.",
        },
        accessibility: {
          title: "הצהרת נגישות | מסעדת באלינג׳רה",
          description:
            "הצהרת הנגישות של אתר מסעדת באלינג׳רה, כולל התאמות נגישות, פרטי קשר ופנייה בנושא נגישות.",
        },
      },
      blogArticleTitleSuffix: " | באלינג׳רה",
    },
    hero: {
      eyebrow: "ביסטרו אתיופי כשר בכרם התימנים",
      title: "מסעדת באלינג׳רה,\nמטבח אתיופי\nמסורתי",
      body: "אנו מציעים חוויה אתיופית אמיתית. תוכלו למצוא אצלנו את המנות האתיופיות המוכרות כמו אינג׳רה לצד מנות שטרם יצא לכם להכיר. התפריט של ״באלינג׳רה״ מבוסס על חומרי גלם טריים בריאים וטבעיים עם תיבול אתיופי ייחודי שמתאים גם לחיך הישראלי.",
    },
    intro: {
      title: "מסעדה אתיופית כשרה בכרם התימנים",
      body: "קשה להסביר במילים את מה שאנחנו מציעים בבאלינג׳רה, אבל אם כבר הבנתם מהשם של המקום, אז כן, אנחנו מכינים אוכל אתיופי מסורתי, בריא, טעים ובעיקר עם מלא מלא צבע! זה בסדר לא נעלבנו אם תגידו לנו שזו הפעם הראשונה שאתם מגיעים אלינו, רק לפני כמה שנים החלטנו להרים את הכפפה או יותר נכון את הסירים ולחשוף לכולם את הטעמים והריחות של מסורת אתיופית/יהודית ארוכת שנים. ואם כבר אתיופי אז אין כמו אינג׳רה טרייה שאנחנו מכינים יום יום (ללא גלוטן). אתם מוזמנים להגיע לטעום ולחוות חוויה יוצאת דופן שכמוה עוד לא חוויתם, אחר כך כבר תחזרו לבד.",
    },
    featureCards: [
      {
        title: "אירועים",
        description:
          "אתם מוזמנים להגיע לטעום ולחוות חוויה יוצאת דופן שכמוה עוד לא חוויתם, אחר כך כבר תחזרו לבד.",
        href: "/events",
        media: "event",
      },
      {
        title: "מסעדה",
        description:
          "ביסטרו קליל וצעיר בפאתי שוק הכרמל המשמש כאכסניה חמה למטבח האתיופי.",
        href: "/about",
        media: "restaurant",
      },
      {
        title: "מוצרים מאתיופיה",
        description:
          "אנחנו מכינים אוכל אתיופי מסורתי, בריא, טעים ובעיקר עם מלא מלא צבע!",
        media: "products",
      },
    ],
    featureSeo: {
      eyebrow: "מסעדה אתיופית כשרה בתל אביב",
      title: "אינג׳רה טרייה ואוכל אתיופי מסורתי בכרם התימנים",
      body: [
        "באלינג׳רה היא מסעדה אתיופית כשרה בכרם התימנים, ליד שוק הכרמל בלב תל אביב. המטבח מגיש אינג׳רה טרייה מקמח טף, תבשילים מתובלים, מנות בשריות וטבעוניות ושולחן חם שנועד לאכילה משותפת.",
        "למי שמחפש אוכל אתיופי כשר בתל אביב, באלינג׳רה מחברת מסורת אתיופית-יהודית עם ביסטרו מקומי צעיר: צלחות צבעוניות, חומרי גלם טבעיים, אינג׳רה ללא גלוטן ואירוח לארוחה במסעדה, הזמנה ב-Wolt או אירוע קטן.",
      ],
    },
    name: {
      title: "איך בא לי אינג׳ירה",
      body: "משמעות השם של המקום הוא משחק מילים בין המילה אינג׳ירה שהוא הלחם האתיופי הלאומי, והמילה באלינג׳רה באמהרית שמשמעותה לאכול ביחד, הדרך המסורתית לאכול באתיופיה היא במשותף.",
    },
    reviews: {
      eyebrow: "מה אומרים עלינו",
      title: "ביקורות של אורחים",
      ratingLabel: "דירוג ממוצע",
      countLabel: "ביקורות",
      allLabel: "לכל הביקורות ב-",
      previous: "הביקורת הקודמת",
      next: "הביקורת הבאה",
      pause: "עצירת הגלילה",
      play: "הפעלת הגלילה",
      carouselLabel: "ביקורות אורחים",
      starsLabel: "מתוך 5 כוכבים",
      businessName: "באלינג׳רה",
      write: "כתיבת ביקורת",
      writeLabel: "כתיבת ביקורת על באלינג׳רה ב-Google (נפתח בלשונית חדשה)",
    },
    aboutPage: {
      eyebrow: "אודות באלינג׳רה",
      title: "בית קטן למטבח אתיופי מסורתי בלב תל אביב",
      body: "באלינג׳רה נולדה מתוך רצון לפתוח שולחן אתיופי אמיתי: אינג׳רה טרייה, תבשילים מתובלים, ירקות, קטניות, בשר וטעמים שמגיעים ממסורת משפחתית. המסעדה יושבת בפאתי שוק הכרמל וכרם התימנים, ומחברת בין אוכל ביתי, הכנסת אורחים וחוויה צבעונית שלא מנסה להיראות כמו שום דבר אחר.",
      highlights: [
        "אינג׳רה טרייה ללא גלוטן מקמח טף",
        "מנות בשריות וטבעוניות לפי המסורת האתיופית",
        "חוויה משפחתית של אכילה משותפת סביב שולחן אחד",
      ],
      storyTitle: "הסיפור של פאנטה",
      story:
        "פאנטה, ילידת אתיופיה שעלתה לישראל, עבדה במשך שנים כעורכת דין. בעיות בריאות שנבעו מתזונה מערבית הובילו אותה לחזור אל המטבח שבו גדלה - וכך גילתה מחדש את הבריאות והטעם בתבשילים המסורתיים של אמה. מתוך המסע הזה נולד הרעיון להקים מקום שמביא את המטבח האתיופי-יהודי אל לב תל אביב. בבאלינג׳רה לא רק מזמינים מנה, אלא פותחים את השולחן, קורעים אינג׳רה בידיים ואוכלים ביחד.",
      press: {
        eyebrow: "בתקשורת",
        title: "כתבו עלינו",
        body: "מאז הפתיחה ב-2015 כתבו על באלינג׳רה עיתונים, מדריכים ומגזינים בארץ ובעולם. הנה חלק מהכתבות, עם קישור לכל אחת מהן.",
        sourceLangLabels: { he: "בעברית", en: "באנגלית" },
        readLabel: "לכתבה",
        summaries: {
          "rest-sigd-2026": "באלינג׳רה בכתבה על מסעדות אתיופיות לכבוד חג הסיגד.",
          "jns-2026": "התפריט האבאיודאי שהגשנו לשבוע הקהילות הנסתרות של מוזיאון אנו.",
          "ynet-2025": "באלינג׳רה פותחת כתבה על חמש מסעדניות אתיופיות-ישראליות ששוברות סטריאוטיפים.",
          "hadassah-2025": "כתבה על שפים ומסעדנים אתיופים-ישראלים, עם המגש הצמחוני שלנו.",
          "travel-insighter-2024": "באלינג׳רה ברשימת המסעדות המומלצות ליד שוק הכרמל וכרם התימנים.",
          "timeout-vegan-2023": "באלינג׳רה ברשימת המסעדות הטבעוניות הטובות בתל אביב.",
          "jpost-2022": "ביקורת מלאה על המגשים, התבשילים והאינג׳רה.",
          "israel21c-2022": "באלינג׳רה ברשימת עשר המסעדות האתיופיות המומלצות בישראל.",
          "timeout-sigd-2021": "באלינג׳רה ראשונה ברשימת חמש מסעדות אתיופיות לכבוד הסיגד.",
          "ynet-2021": "ראיון עם פאנטה על תבלינים, זיכרונות ומטבח אתיופי.",
          "taste-2018": "כתבה על המטבח של יהודי אתיופיה בישראל, עם פאנטה והמנות שמחוץ לתפריט ללקוחות הקבועים.",
          "mako-2015": "מבט ראשון על המסעדה החדשה בכרם התימנים.",
          "timeout-2015": "ידיעה מוקדמת: Time Out מבשר על ׳מסעדת שף אתיופית ראשונה׳ בכרם התימנים.",
          "secret-tel-aviv": "המדריך העירוני ממליץ על באלינג׳רה כמקום צבעוני ליד השוק, עם תפריט קצר סביב האינג׳רה.",
          asif: "המלצה באתר אסיף, המרכז לתרבות האוכל בישראל.",
        },
      },
    },
    eventsPage: {
      eyebrow: "אירועים בבאלינג׳רה",
      title: "אירועים וקייטרינג אתיופי",
      body: "המסעדה מתאימה למפגשים משפחתיים, ימי הולדת, ארוחות צוות וחוויות טעימה סביב המטבח האתיופי. אנחנו שומרים על האופי החם של המקום, עם תפריט שמבוסס על אינג׳רה טרייה, תבשילים בשריים או טבעוניים ושולחן שמזמין לאכול ביחד. מגשים משותפים מאפשרים לנו להתאים את הכמות לגודל הקבוצה - מארוחה זוגית ועד מפגש גדול.",
      options: [
        "ארוחות קבוצתיות סביב שולחן משותף",
        "טעימות היכרות עם המטבח האתיופי",
        "תפריט בשרי או טבעוני לפי אופי האירוע",
        "התאמת המגשים לגודל הקבוצה, קטנה או גדולה",
      ],
      ctaTitle: "רוצים לתכנן אירוע?",
      ctaBody:
        "שלחו לנו פרטים ונבנה יחד ארוחה שמתאימה לקבוצה, לשעה ולסגנון האירוח.",
      eventSeo: {
        eyebrow: "אירועים תיירותיים במסעדה אתיופית כשרה בתל אביב",
        title: "חוויה קולינרית אתיופית בכרם התימנים ההיסטורי",
        body: [
          "באלינג׳רה מארחת אירועים תיירותיים, ארוחות טעימה תרבותיות, ימי הולדת, מפגשים משפחתיים וארוחות צוות בכרם התימנים, אחת השכונות ההיסטוריות של תל אביב ליד שוק הכרמל. החוויה בנויה סביב אינג׳רה טרייה, מגשים משותפים, מסורת אתיופית-יהודית ואירוח מקומי חם.",
          "לקבוצות שמחפשות חוויית אוכל מיוחדת בתל אביב, באלינג׳רה מציעה אפשרויות טבעוניות ובשריות, תבשילים צבעוניים ושולחן שנועד לאכילה משותפת - תחנה טבעית למבקרים שרוצים לגלות מטבח אתיופי בתוך סביבה מקומית היסטורית.",
          "בנוסף לאירועים במסעדה, באלינג׳רה מציעה קייטרינג אתיופי לאירועים פרטיים בתל אביב: ימי הולדת, כנסים, ארוחות צוות ומפגשי משפחה. אנחנו מגיעים עם תפריט מלא, אינג׳רה טרייה ואווירה חמה שהופכת כל אירוע לחוויה ייחודית.",
          "מומלץ ליצור איתנו קשר מראש, במיוחד לקבוצות גדולות או לתאריכים מבוקשים, כדי לתאם יחד את המקום, התפריט וסגנון ההגשה המתאימים לאירוע שלכם.",
        ],
      },
      form: {
        title: "ספרו לנו על האירוע",
        body: "מלאו את הפרטים ונחזור אליכם בהקדם כדי לתכנן יחד את האירוע.",
        submit: "שליחת פרטים",
        sending: "שולח…",
        success: "פנייתך נשלחה! ניצור איתך קשר בהקדם.",
        error:
          "שליחת הטופס נכשלה. נסו שוב בעוד רגע או התקשרו אלינו ונשמח לעזור.",
        consent: "אני מאשר/ת שיחזרו אליי לגבי האירוע.",
        fields: {
          name: {
            label: "שם מלא",
            placeholder: "איך לפנות אליכם",
          },
          email: {
            label: "אימייל",
            placeholder: "name@example.com",
          },
          phone: {
            label: "טלפון",
            placeholder: "050-000-0000",
          },
          date: {
            label: "תאריך רצוי",
            placeholder: "בחרו תאריך",
          },
          guests: {
            label: "מספר משתתפים",
            placeholder: "לדוגמה 18",
          },
          message: {
            label: "מה חשוב שנדע?",
            placeholder:
              "סוג האירוע, שעה מועדפת, העדפות אוכל וכל פרט שיעזור לנו לחזור אליכם.",
          },
        },
      },
    },
    menuPage: {
      title: "התפריט של באלינג׳רה",
      body: "באלינג׳רה מציעה מאכלי עדה אתיופיים מסורתיים סביב אינג׳רה טרייה מקמח טף: מגשי אינג׳רה טבעוניים ובשריים, טיבס, דורו וואט, סיגה וואט ופירפיר, בטעמים אותנטיים.",
      sections: [
        {
          title: "תפריט אוכל",
          items: [
            {
              name: "סלט נפרו",
              description: "סלט חיטה, עם עשבי תיבול וחמוציות",
              price: "60 ₪",
            },
            {
              name: "סלט הבית",
              description:
                "חסה, בצל, כוסברה ונענע, ברוטב שמן זית וטחינת הבית",
              price: "62 ₪",
            },
            {
              name: "חציל בטחינה אתיופית",
              description: "טחינה אתיופית אורגנית, סלסה אתיופית",
              price: "55 ₪",
            },
            {
              name: "אינג׳רה פירפיר",
              description: "סלט עם חתיכות קטנות של אינג׳רה",
              price: "60 ₪",
            },
            {
              name: "פירפיר",
              description:
                "חתיכות אינג׳רה מוקפצות עם בצל ובירברי, תיבול אתיופי חריף",
              price: "65 ₪",
            },
            {
              name: "המנה הירוקה",
              description: "עשבי תיבול, חתיכות אינג׳רה ואבוקדו",
              price: "70 ₪",
            },
            {
              name: "צלוחית טחינה אתיופית אורגנית מתובלת",
              description: "בתערובת תבלינים ייחודית",
              price: "35 ₪",
            },
            {
              name: "צלחת פלפלים חריפים מיוחדת",
              price: "25 ₪",
            },
            {
              name: "דאבו",
              description: "לחם אתיופי, חתיכות לחם בתיבול ייחודי",
              price: "20 ₪",
            },
            {
              name: "מרק היום",
              description: "תוספת טבעונית 28 ₪ / תוספת בשרית 55 ₪",
              price: "40 ₪",
            },
            {
              name: "באלינג׳רה שירו",
              description: "אינג׳רה עם שירו + פלפל חריף טרי",
              price: "55 ₪",
            },
            {
              name: "באלינג׳רה ליחיד טבעונית",
              description:
                "4 תוספות טבעוניות לבחירה, ממגוון קטניות וירקות מבושלים",
              price: "65 ₪",
            },
            {
              name: "באלינג׳רה זוגית טבעונית",
              description:
                "7 תוספות טבעוניות לבחירה, ממגוון קטניות וירקות מבושלים",
              price: "120 ₪",
            },
            {
              name: "ראם אינג׳רה",
              description: "מנות בשריות, אינג׳רה, 3 תוספות צמחוניות + סלט קטן",
              price: "150 ₪",
            },
            {
              name: "באלינג׳רה זוגית בשרית",
              description:
                "2 סוגי בשר לבחירה, 2 אינג׳רות, 4 תוספות צמחוניות + סלט קטן",
              price: "155 ₪",
            },
            {
              name: "פסטיבל באלינג׳רה",
              description:
                "7 תוספות טבעוניות + 3 מנות בשריות + סלט גדול + טחינה אתיופית (מתאים ל-3 סועדים)",
              price: "220 ₪",
            },
            {
              name: "טיבס באלינג׳רה ליחיד",
              description:
                "קוביות בשר מוקפצות במחבת עם פלפל חריף ובצל, 2 תוספות צמחוניות + סלט קטן",
              price: "90 ₪",
            },
            {
              name: "טיבס באלינג׳רה זוגי",
              description:
                "קוביות בשר מוקפצות במחבת עם פלפל חריף ובצל, 2 תוספות צמחוניות + סלט קטן",
              price: "160 ₪",
            },
            {
              name: "סיגה וואט",
              description:
                "חריף / לא חריף. תבשיל בשר בקר עם בצל, שום ותיבול אתיופי + 2 תוספות טבעוניות",
              price: "80 ₪",
            },
            {
              name: "סיגה פירפיר",
              description:
                "חתיכות אינג׳רה עם חתיכות בשר ברוטב אדום + 3 תוספות טבעוניות",
              price: "70 ₪",
            },
            {
              name: "דורו וואט",
              description:
                "תבשיל עוף עם ביצה, בצל, שום ותיבול חריף + 2 תוספות טבעוניות",
              price: "70 ₪",
            },
          ],
        },
        {
          title: "באלינג׳רה עסקית",
          items: [
            {
              name: "באלינג׳רה יחיד טבעונית",
              description: "7 תוספות טבעוניות + סלט קטן",
              price: "70 ₪",
            },
            {
              name: "באלינג׳רה יחיד בשרית",
              description: "בשר לבחירה + 4 תוספות צמחוניות + סלט קטן",
              price: "82 ₪",
            },
          ],
        },
        {
          title: "שתייה קלה",
          items: [
            { name: "מים נביעות", price: "7 ₪" },
            { name: "קינלי סודה", price: "8 ₪" },
            { name: "לימונדה", price: "15 ₪" },
            { name: "פריגת תפוזים / פריגת אשכוליות", price: "9 ₪" },
            { name: "פיוזטי", price: "12 ₪" },
            { name: "קוקה קולה / זירו / דייט", price: "12 ₪" },
            { name: "פנטה", price: "12 ₪" },
            { name: "ספרייט", price: "12 ₪" },
          ],
        },
        {
          title: "שתייה חמה",
          items: [
            { name: "כוס בונה - קפה אתיופי", price: "10 ₪" },
            { name: "שי - תה תבלינים", price: "15 ₪" },
            { name: "שי - תה תבלינים + ג׳ינג׳ר", price: "18 ₪" },
            { name: "ג׳בנה - קנקן בונה (קפה אתיופי)", price: "35 ₪" },
          ],
        },
        {
          title: "אלכוהול",
          items: [
            { name: "בירה אתיופית", price: "23 ₪" },
            { name: "ערק", price: "40/25 ₪" },
            { name: "קוקטייל", price: "50 ₪" },
            { name: "ויסקי", price: "50 ₪" },
            { name: "יין - כוס / בקבוק", price: "32/120 ₪" },
          ],
        },
      ],
    },
    blogPage: {
      eyebrow: "בלוג באלינג׳רה",
      title: "סיפורים, טעמים ומסורת מהמטבח האתיופי",
      body: "הבלוג נותן מקום לסיפורים שמאחורי האוכל: אינג׳רה, טף, אכילה משותפת והטעמים שמחברים בין מסורת אתיופית לחיים בתל אביב.",
      articleEyebrow: "מאמר מהבלוג",
      backLabel: "חזרה לבלוג",
      posts: [
        {
          slug: "injera-heart-of-meal",
          title: "מה זה אינג׳רה? הלחם האתיופי מקמח טף",
          excerpt:
            "אינג׳רה היא הלחם השטוח והחמצמץ של אתיופיה, מקמח טף שעובר תסיסה. ממה מכינים אותה, איך היא נאפית, איך אוכלים אותה ואיפה טועמים אינג׳רה טרייה בתל אביב.",
          publishedAt: "2026-06-22",
          modifiedAt: "2026-12-01",
          relatedSlug: "injera-gluten-free",
          body: [
            {
              heading: "מה זה אינג׳רה?",
              paragraphs: [
                "אינג׳רה היא הלחם הלאומי של אתיופיה: לחם שטוח, עגול ודק, עם מרקם ספוגי וטעם חמצמץ קל. בעברית כותבים את השם בכמה דרכים - אינג׳רה, אינגרה או אנג׳רה - וכולן מתייחסות לאותו לחם. גם ב-Ynet וגם במעריב משווים אותה ללחוח התימני, השוואה שמרגישה טבעית במיוחד בכרם התימנים, שבו נמצאת באלינג׳רה.",
                "מי שפוגש אותה רק כעוד לחם ליד המנה מפספס את התפקיד האמיתי שלה. ב-Ynet תיארו אותה כלחם שהוא גם הצלחת, ובמעריב סיפרו איך הסועדים בוצעים ממנה, אוספים איתה מהתוספות ואוכלים. לפי Ynet, ארוחה אתיופית בנויה בדרך כלל משלושה-ארבעה מטבלים שמונחים על האינג׳רה. היא הבסיס של הארוחה, המשטח שעליו מניחים את התבשילים, הכלי שבעזרתו אוספים כל ביס, וגם הדרך שבה כולם מתחברים לאותו מגש.",
                "סקירה שפורסמה ב-2020 בכתב העת Journal of Ethnic Foods מגדירה את האינג׳רה כמזון בסיס מותסס שמכינים בדרך כלל מקמח טף, ומציינת שכמעט כל האתיופים אוכלים אותה לפחות פעם ביום. הטף הוא דגן קטן, עשיר ומזין, שמלווה את המטבח האתיופי במשך דורות.",
              ],
            },
            {
              heading: "מאיפה מגיעה החמיצות של האינג׳רה",
              paragraphs: [
                "החמיצות היא הדבר הראשון שמרגישים בביס, והיא לא מגיעה מתיבול. היא תוצאה של תסיסה: בלילת הטף מותססת בעזרת מחמצת, בדומה ללחם מחמצת. כך מסביר המתכון של אלעזר טמנו באסיף, המרכז לתרבות האוכל בישראל: הטעם החמצמץ המוכר של האינג׳רה מגיע ממחמצת טף. גם ב-Ynet מייחסים את הטעם והריח החמצמצים לתהליך ההחמצה הארוך שעובר הבצק.",
                "התסיסה אחראית גם על המרקם. לפי ה-Exploratorium, מוזיאון המדע של סן פרנסיסקו, היא שנותנת לאינג׳רה את המרקם האוורירי והמלא בועות, יחד עם חמיצות עדינה. בזכות המרקם הזה האינג׳רה סופגת היטב תבשילים רכים, רטבים ותבלינים.",
                "גם הטף עצמו מגיע ביותר מסוג אחד. ב-Ynet מסבירים שיש שני סוגי טף, בהיר וחום, ושהאתיופים משתמשים בעיקר בבהיר, שקל יותר לעיכול. באותו מתכון באסיף מופיעות שתי האפשרויות: טף לבן או טף חום.",
              ],
            },
            {
              heading: "איך מכינים אינג׳רה במסורת האתיופית",
              paragraphs: [
                "הבסיס פשוט: קמח טף ומים. מה שדורש סבלנות הוא התסיסה. קודם מכינים מחמצת, ורק אחר כך את הבלילה עצמה, שתוססת עד שהיא מוכנה לאפייה.",
                "כמה זמן זה לוקח? התשובה משתנה ממטבח למטבח. במתכון של אסיף מטפחים את המחמצת כחמישה ימים, ואת האינג׳רה עצמה מכינים בעוד כיומיים. ב-Ynet הבצק תוסס מחוץ למקרר ארבעה ימים בחורף ויומיים בקיץ. ובכתבה של מעריב, חנה טמנו מעדיפה לתת לבצק לתסוס יומיים בלבד, ולא ארבעה כמו שנהוג, כדי שהאינג׳רה לא תחמיץ מדי ותקבל טעם מעודן יותר.",
                "את הבלילה יוצקים על מחבת עגולה וגדולה. במעריב מתארים את המגוגו, מחבת חרס או ברזל חשמלית גדולה במיוחד. תוך כדי האפייה נפתחים על פני האינג׳רה חורים קטנים, ולפי ה-Exploratorium הם הסימן שהיא מוכנה, בלי צורך להציץ מתחת.",
                "לפי הסקירה ב-Journal of Ethnic Foods, שלבי ההכנה, מעיבוד הדגן ועד האפייה, עדיין נעשים ברובם לפי ידע מסורתי. זו מלאכה שנלמדת במטבח, לא מתוך ספר.",
              ],
            },
            {
              heading: "אינג׳רה בבאלינג׳רה",
              paragraphs: [
                "אצלנו האינג׳רה טרייה, ואנחנו מכינים אותה יום יום. היא עשויה מקמח טף, ומי שתוהה מה זה אומר לגבי גלוטן ימצא את הפרטים במאמר על אינג׳רה וגלוטן. כל מגש בבאלינג׳רה מוגש על אינג׳רה, והיא לא משתלטת על המנה אלא מאזנת אותה: מרככת חריפות, סופגת תבשילים עשירים ומדגישה את הטעמים של קטניות, ירקות ובשר.",
                "בתפריט יש גם מנות שבנויות על האינג׳רה עצמה: פירפיר, אינג׳רה פירפיר, סיגה פירפיר והמנה הירוקה, ולצדן באלינג׳רה שירו, שמוגש על אינג׳רה. על מנות הפירפיר כתבנו בהרחבה במאמר על סיגה וואט וטיבס.",
                "באלינג׳רה נמצאת בכרם התימנים, ליד שוק הכרמל, וזה המקום לטעום אינג׳רה טרייה כמו שהיא אמורה להיות: במרכז השולחן.",
              ],
            },
            {
              heading: "לאכול מאותו מגש",
              paragraphs: [
                "במסורת האתיופית, המגש המשותף הוא לא רק צורת הגשה. הוא מבטא הכנסת אורחים, אמון וקירבה. אלעזר טמנו מספר באסיף שבתרבות האתיופית נחשב לא מנומס לאכול ממנות אישיות, ושבמסורת כולם אכלו מאותו מגש, מכוסה באינג׳רה גדולה. עם זאת, הוא מוסיף, הזמן והמקום שינו את המסורת הזו, ואפשר להכין היום גם אינג׳רות בגודל אישי. במעריב מתארים את המוסב, המגש העגול והנמוך שעליו מונחת האינג׳רה.",
                "לפי The Cultural Atlas, כל אחד אוסף מהמגש ביד ימין, והאינג׳רה משמשת ככף. ויש מנהג שקשה לשכוח: הגורשה. המארח או אחד הסועדים מאכיל את האורח ביד, ומגיש לו לפה את הביסים הטעימים ביותר, כאות כבוד. גם סדר ההגשה אומר משהו: מגישים לפי גיל ומעמד, והמבוגרים והאורחים המכובדים מקבלים ראשונים. מי שרוצה ללמוד את הטכניקה צעד אחר צעד ימצא אותה במדריך איך אוכלים אינג׳רה.",
                "לכן אצלנו כל שולחן מתחיל באינג׳רה. השם באלינג׳רה עצמו פירושו לאכול ביחד, ומי שמגיע אלינו בפעם הראשונה מגלה מהר מאוד שאינג׳רה היא לא תוספת. היא הדרך שבה הארוחה מתחילה, נפתחת ונזכרת.",
              ],
            },
          ],
          relatedLink: { label: "גלו את התפריט המלא", path: "/menu" },
          sources: [
            {
              label: "Ynet: אוכל על - 3 מתכונים מהמטבח האתיופי (2014)",
              url: "https://www.ynet.co.il/articles/mobile/0,7340,L-4520202,00.html",
            },
            {
              label: "מעריב: מאתיופיה באהבה - הצצה טעימה למטבח האתיופי לרגל חג הסיגד (2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "אסיף - המרכז לתרבות האוכל בישראל: האינג׳רה של אלעזר טמנו",
              url: "https://asif.org/en/recipes/injera-ethiopian-flatbread/",
            },
            {
              label: "Journal of Ethnic Foods: Injera (An Ethnic, Traditional Staple Food of Ethiopia) - A review (2020)",
              url: "https://journalofethnicfoods.biomedcentral.com/articles/10.1186/s42779-020-00069-x",
            },
            {
              label: "Exploratorium: Injera",
              url: "https://annex.exploratorium.edu/cooking/bread/recipe-injera.html",
            },
            {
              label: "The Cultural Atlas: Ethiopian Culture - Etiquette",
              url: "https://theculturalatlas.org/articles/a8dd883c-565f-45b7-bed2-c9a44f7011ea",
            },
          ],
        },
        {
          slug: "eat-together-balinjera",
          title: "איך אוכלים ביחד בבאלינג׳רה",
          excerpt:
            "באלינג׳רה נבנתה סביב רעיון של שולחן פתוח: מגש משותף, ידיים סביב האוכל ושיחה שמתקדמת בקצב טבעי.",
          publishedAt: "2026-06-22",
          modifiedAt: "2026-06-22",
          relatedSlug: "balinjera-tel-aviv-since-2015",
          body: [
            {
              heading: "למה קוראים למקום באלינג׳רה",
              paragraphs: [
                "השם באלינג׳רה מחזיק בתוכו את הרעיון המרכזי של המקום: לאכול ביחד. בארוחה אתיופית מסורתית האוכל לא בנוי ממנות נפרדות לכל סועד, אלא ממגש שנפתח במרכז השולחן ומזמין את כולם להשתתף בו.",
                "כשמגש כזה מגיע לשולחן, כל אחד רואה את אותם צבעים וטעמים: תבשילי קטניות, ירקות מתובלים, רטבים עשירים, מנות בשריות או טבעוניות ואינג׳רה טרייה שמחזיקה את הכל. הבחירה מה לקחת, איך לשלב טעמים ומתי לחזור לעוד ביס מתרחשת תוך כדי שיחה.",
              ],
            },
            {
              heading: "איך אכילה משותפת משנה את החוויה",
              paragraphs: [
                "החוויה הזו משנה את מערכת היחסים עם האוכל. במקום צלחת אישית שמפרידה בין הסועדים, יש מרכז משותף שמקרב אותם. הידיים נעות סביב אותו מגש, הביסים משתנים מאדם לאדם, והארוחה מרגישה פחות כמו סדר קבוע ויותר כמו מפגש חי.",
                "אצלנו בבאלינג׳רה חשוב לשמור על הקצב הזה גם במסעדה. אנחנו רוצים שאנשים ירגישו בנוח לשאול, לטעום, לחלוק ולהכיר טעמים חדשים. מי שלא מכיר אוכל אתיופי יכול להתחיל לאט, לקחת ביס קטן, להבין את החריפות, את החמיצות ואת העומק, ואז לבנות לעצמו שילוב אישי.",
              ],
            },
            {
              heading: "למי מתאימה ארוחה משותפת בבאלינג׳רה",
              paragraphs: [
                "האכילה המשותפת מתאימה במיוחד למפגשים משפחתיים, לארוחות חברים, לקבוצות שמגיעות לטעום משהו חדש וגם לאנשים שמגיעים לבד ורוצים להרגיש חלק ממקום חם. האוכל צבעוני, אבל החוויה היא לא רק צבע. היא נבנית מהדרך שבה השולחן נפתח ומהאופן שבו אנשים מגיבים אליו.",
                "בלב תל אביב, ליד שוק הכרמל וכרם התימנים, אנחנו מנסים לשמור על התחושה הזו של בית פתוח. באלינג׳רה היא מסעדה קטנה, אבל השולחן שלה רחב: מסורת אתיופית, חומרי גלם טבעיים, אינג׳רה טרייה ואירוח שמזכיר שאוכל טוב לא רק משביע, אלא גם מחבר.",
              ],
            },
          ],
          relatedLink: { label: "לאירועים וקבוצות", path: "/events" },
        },
        {
          slug: "kosher-ethiopian-food-carmel-market",
          title: "מסעדה כשרה ליד שוק הכרמל: כשרות, בשרי וטבעוני",
          excerpt:
            "באלינג׳רה בכרם התימנים, ליד שוק הכרמל, בכשרות הרבנות תל אביב (כשרות רגילה). מסעדה בשרית ללא מוצרי חלב, עם מגוון מנות טבעוניות ואינג׳רה טרייה מטף.",
          publishedAt: "2026-07-19",
          modifiedAt: "2026-12-15",
          relatedSlug: "kerem-hateimanim-guide",
          body: [
            {
              heading: "כרם התימנים כבסיס לגילוי המטבח האתיופי",
              paragraphs: [
                "כרם התימנים, השכונה הקטנה שלצד שוק הכרמל, היא אחת הנקודות המעניינות בתל אביב לגלות בהן מטבחים ממסורות שונות. בין הדוכנים והרחובות הצרים יש גם פינה שקטה יחסית שמזמינה חוויה שונה: מטבח אתיופי מסורתי, עם ריחות תבלינים, אינג׳רה טרייה ומגשים צבעוניים.",
                "הקרבה לשוק הכרמל הופכת את הביקור לקל: אפשר לשלב סיור בשוק עם ארוחה שמביאה איתה עולם טעמים אחר לגמרי. זה גם המקום שבו באלינג׳רה פועלת - מסעדה קטנה שמנסה לשמור על התחושה הביתית של האוכל שהיא מגישה.",
              ],
            },
            {
              heading: "מה זה בדיוק אוכל אתיופי כשר?",
              paragraphs: [
                "אוכל אתיופי כשר משלב בין מסורת בישול אתיופית לבין כללי כשרות. בבאלינג׳רה זה אומר תעודת כשרות מהרבנות תל אביב (כשרות רגילה), ותפעול כמסעדה בשרית - ללא מוצרי חלב במקום. כך אפשר ליהנות מהתבשילים המסורתיים בלי לוותר על שמירת כשרות.",
                "מי שמכיר מטבח אתיופי יודע שהוא מתאפיין בתבשילי קטניות וירקות מתובלים לצד מנות בשריות, מוגשים יחד על אינג׳רה. השילוב הזה מאפשר תפריט מגוון שמכיל גם אפשרויות טבעוניות וגם מנות בשריות, הכל תחת קורת גג אחת ותפריט אחד כשר.",
              ],
            },
            {
              heading: "באלינג׳רה במדריך המסעדות הכשרות של Secret Tel Aviv",
              paragraphs: [
                "המדריך של Secret Tel Aviv למסעדות הכשרות בעיר, שעודכן לאחרונה בספטמבר 2026, יוצא מנקודה פשוטה: הסצנה הכשרה בתל אביב כבר מזמן לא מסתכמת במסעדה בשרית אחת וחלבית אחת. יש בה סושי, מטבח אסייתי, איטלקי והמבורגרים, ולפי המדריך לא צריך לנסוע לירושלים בשביל ארוחה כשרה טובה. כשלושים מסעדות ממוינות בו לפי סוג: בשריות, חלביות, אסייתיות, אוכל רחוב ועוד.",
                "באלינג׳רה מופיעה במדריך ברחוב מל״ן 4, בלב השוק ההומה. מעניין לראות איך כל גרסה של המדריך ממיינת אותה: בגרסה האנגלית היא נמצאת בפרק המסעדות המזרח-תיכוניות, ובגרסה העברית בפרק המסעדות האפריקאיות והים-תיכוניות, תחת הכותרת ״מטבח אתיופי בשרי״. זה גם האופן שבו המסעדה פועלת: רבנות תל אביב, כשרות רגילה, מסעדה בשרית ללא מוצרי חלב.",
                "התיאור במדריך מדבר על תפריט קצר שנשען בעיקר על אינג׳רה גדולה מקמח טף, עם עדשים, בשר וסלטי עשבי תיבול, ועל תקרה צבעונית ואווירה אתיופית פשוטה. מבין המנות הוא מציין במיוחד את קרם החציל בטחינה אורגנית, ולסיום הארוחה ממליץ על קפה אתיופי או תה מתובל. באתר של Secret Tel Aviv באלינג׳רה מופיעה גם ברשימת המסעדות המומלצות בעיר, כמקום צבעוני בלב השוק.",
              ],
            },
            {
              heading: "מה כתב הג׳רוזלם פוסט על ארוחה בבאלינג׳רה",
              paragraphs: [
                "בדצמבר 2022 פרסם הג׳רוזלם פוסט ביקורת מלאה על באלינג׳רה. הכותב, שכבר אכל במקום לפני כן, תיאר מסעדה לא גדולה בפינת הרחובות מל״ן והכובשים, ליד שוק הכרמל, עם עיצוב צבעוני ומקומות ישיבה בחוץ. כשהגיע, פאנטה סיפרה את הסיפור שלה לקבוצה של תגלית. לפי הביקורת, המסעדה כשרה ובהשגחת הרבנות.",
                "על השולחן הגיעו חציל בטחינה אתיופית עם סלסה, לצד דאבו, לחם מתוק ואוורירי. אחריו הגיע מגש של שמונה תבשילים על אינג׳רה מקמח טף, שהכותב תיאר כמתוקה-חמצמצה, ממלוחים ועד חריפים, וסלט פשוט בלימון ושמן זית. לשתייה: בירה אתיופית ותה עם נגיעה של קינמון. ועל האכילה בלי סכו״ם הוא כתב שהאינג׳רה מחליפה את המזלג, ושהטלפונים נשארים בצד. מי שמגיע בפעם הראשונה ימצא את הטכניקה צעד אחר צעד במדריך איך אוכלים אינג׳רה.",
                "הביקורת סיפרה גם על פאנטה, שעזבה את עבודתה כעורכת דין בפרקליטות כדי לפתוח את המסעדה, והציגה את האוכל כדרך שלה להתחבר לשורשים. ובאותה רוח שחוזרת גם ב-Secret Tel Aviv, הכותב ראה בבאלינג׳רה ביטוי לצד יפה של התרבות הישראלית: יהודים מארצות שונות שחולקים זה עם זה מתכונים מסורתיים.",
              ],
            },
            {
              heading: "למה כדאי להתחיל דווקא באינג׳רה",
              paragraphs: [
                "האינג׳רה שמכינים בבאלינג׳רה טרייה מקמח טף, וטבעית ללא גלוטן. היא לא רק הלחם שמלווה את הארוחה, אלא הבסיס שעליו בנויה כל החוויה - המשטח שממנו אוספים את התבשילים ביד, וגם הסיבה שהארוחה הופכת למשותפת.",
                "למי שמגיע לאזור שוק הכרמל וכרם התימנים בפעם הראשונה, ארוחה אתיופית כשרה בבאלינג׳רה היא דרך נעימה להכיר מטבח שונה, מבלי להתרחק מהלב התוסס של תל אביב.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "Secret Tel Aviv: Best Kosher Restaurants in Tel Aviv (2026)",
              url: "https://www.secrettelaviv.com/magazine/blog/toptens/kosher-restaurants-in-tel-aviv",
            },
            {
              label: "Secret Tel Aviv: מסעדות כשרות הכי שוות בתל אביב (2026)",
              url: "https://www.secrettelaviv.com/magazine/blog/toptens/%D7%94%D7%9E%D7%A1%D7%A2%D7%93%D7%95%D7%AA-%D7%94%D7%9B%D7%A9%D7%A8%D7%95%D7%AA-%D7%94%D7%9B%D7%99-%D7%A9%D7%95%D7%95%D7%AA-%D7%91%D7%AA%D7%9C-%D7%90%D7%91%D7%99%D7%91",
            },
            {
              label: "Secret Tel Aviv: Balinjera",
              url: "https://www.secrettelaviv.com/best/tags/best-restaurants/balinjera",
            },
            {
              label: "ג׳רוזלם פוסט: Balinjera: Authentic Ethiopian food in Tel Aviv - review (2022)",
              url: "https://www.jpost.com/food-recipes/article-723818",
            },
          ],
        },
        {
          slug: "ethiopian-catering-events-tel-aviv",
          title: "קייטרינג אתיופי לאירועים בתל אביב",
          excerpt:
            "קייטרינג אתיופי מביא לאירוע מגשים משותפים, אינג׳רה טרייה וחוויית אכילה שמערבת את כל האורחים - מתאים למגוון סוגי אירועים בתל אביב.",
          publishedAt: "2026-07-19",
          modifiedAt: "2026-12-28",
          relatedSlug: "ethiopian-dishes-glossary",
          body: [
            {
              heading: "מה מייחד קייטרינג אתיופי",
              paragraphs: [
                "קייטרינג רגיל נוטה להיות מבוסס על מנות אישיות שמוגשות בנפרד לכל אורח. קייטרינג אתיופי עובד אחרת: המגש המשותף עומד במרכז, וכל האורחים אוכלים ממנו יחד באמצעות אינג׳רה. זו לא רק צורת הגשה, אלא חוויה שמעודדת שיחה ואינטראקציה סביב השולחן.",
                "בבאלינג׳רה אנחנו מביאים את הגישה הזו לאירועים פרטיים בתל אביב, עם תבשילים בשריים וטבעוניים זה לצד זה. כך קל להתאים את הארוחה גם לקבוצה שבה חלק מהאורחים אוכלים בשר וחלק לא. המנות לקוחות מהתפריט שלנו במסעדה, ולכן כדאי להתחיל ממנו.",
              ],
            },
            {
              heading: "לאילו אירועים מתאים קייטרינג אתיופי",
              paragraphs: [
                "קייטרינג אתיופי מתאים למגוון רחב של אירועים: ימי הולדת, כנסים, ארוחות צוות ומפגשי משפחה. האופי הצבעוני והחווייתי של האוכל הופך אותו לבחירה טובה במיוחד לאירועים שרוצים להציע לאורחים חוויה שונה מהרגיל, לא רק ארוחה.",
                "מכיוון שהמגשים משותפים, קל להתאים את הכמות לגודל האירוע - מארוחה משפחתית קטנה ועד מפגש גדול יותר. אנחנו ממליצים ליצור קשר מראש כדי לתאם יחד את התפריט וסגנון ההגשה המתאימים.",
              ],
            },
            {
              heading: "איך בונים מגשים לקבוצה",
              paragraphs: [
                "התפריט במסעדה נותן מושג טוב לגבי מה שיש במגש. במגש טבעוני לזוג בוחרים 7 תוספות של קטניות וירקות מבושלים. במגש בשרי לזוג יש 2 סוגי בשר לבחירה, 2 אינג׳רות, 4 תוספות צמחוניות וסלט קטן. פסטיבל באלינג׳רה מתאים ל-3 סועדים: 7 תוספות טבעוניות, 3 מנות בשריות, סלט גדול וטחינה אתיופית.",
                "בקבוצה מעורבת אפשר לשלב מגשים טבעוניים ומגשים בשריים. אלה מנות של המסעדה ולא חבילות קייטרינג: הן עוזרות להבין מה אתם אוהבים, ואת התפריט לאירוע קובעים יחד.",
              ],
            },
            {
              heading: "במסעדה או אצלכם",
              paragraphs: [
                "במסעדה יושבים סביב שולחן משותף בכרם התימנים, ליד שוק הכרמל. זה מתאים לימי הולדת, לארוחות צוות, למפגשים משפחתיים ולטעימת היכרות עם המטבח האתיופי.",
                "מעדיפים לארח אצלכם? באירועים פרטיים בתל אביב הארוחה כולה באה אליכם, מהתבשילים והתוספות ועד האינג׳רה הטרייה מקמח טף. אם הקבוצה גדולה או שהתאריך מבוקש, כדאי לפנות אלינו מוקדם.",
              ],
            },
            {
              heading: "מה כותבים לנו בטופס",
              paragraphs: [
                "בטופס שבעמוד האירועים ממלאים שם, אימייל, טלפון, תאריך רצוי ומספר משתתפים. עוד לא יודעים בדיוק כמה תהיו? רשמו הערכה וציינו את זה בהודעה.",
                "בהודעה עצמה ספרו לנו מה חוגגים או מה סוג האירוע, באיזו שעה נוח לכם, אם תרצו לשבת במסעדה או לארח אצלכם, אם מתאים לכם בשרי, טבעוני או גם וגם, ואילו העדפות אוכל יש לאורחים. למשל: ״יום הולדת בערב, אצלנו בבית, חצי מהאורחים טבעונים״. משם נחזור אליכם ונתכנן יחד.",
              ],
            },
          ],
          relatedLink: { label: "לעמוד האירועים", path: "/events" },
        },
        {
          slug: "ethiopian-dishes-glossary",
          title: "מילון מנות אתיופיות: וואט, פירפיר, שירו ועוד",
          excerpt:
            "וואט, טיבס, פירפיר ושירו, וגם אינג׳רה, בירברי ודאבו: מה יש בכל מנה אתיופית, מה חריף ומה עדין, ואיך לבחור בביקור הראשון במסעדה.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-01",
          relatedSlug: "siga-wat-tibs-ethiopian-stew",
          body: [
            {
              heading: "הבסיס: אינג׳רה, בירברי ודאבו",
              paragraphs: [
                "לפני שמדברים על מנות, כדאי להכיר שלושה מושגים שחוזרים בכל התפריט. אינג׳רה היא הלחם השטוח שעליו מוגשת כל הארוחה, מוכן אצלנו טרי מקמח טף. בירברי הוא תערובת התבלינים האתיופית שנותנת לתבשילים רבים את הצבע האדום ואת החריפות המאפיינת. דאבו הוא לחם אתיופי רגיל, שמוגש לצד המנות.",
                "ההבדל בין אינג׳רה לדאבו חשוב לא רק לטעם: האינג׳רה עשויה מקמח טף וטבעית ללא גלוטן, בעוד שהדאבו הוא לחם חיטה רגיל. מי שנמנע מגלוטן צריך לשים לב להבחנה הזו.",
              ],
            },
            {
              heading: "התבשילים: וואט, טיבס ופירפיר",
              paragraphs: [
                "וואט הוא השם הכללי לתבשיל אתיופי מבושל לאט. דורו וואט הוא תבשיל עוף עם ביצה, בצל, שום ותיבול חריף פיקנטי. סיגה וואט הוא המקבילה עם בשר בקר - בצל, שום ותיבול אתיופי, וניתן להזמין אותו חריף או לא חריף.",
                "טיבס עובד אחרת: במקום בישול ארוך, מדובר בנתח בשר מוקפץ על מחבת עם בצל ותיבול ייחודי. פירפיר הוא מנה שמבוססת על חתיכות אינג׳רה עצמן, מוקפצות עם בצל ובירברי - כלומר האינג׳רה כאן היא לא רק הבסיס אלא המנה עצמה.",
              ],
            },
            {
              heading: "שירו והצד הטבעוני",
              paragraphs: [
                "שירו הוא אחד התבשילים האהובים במטבח האתיופי - תבשיל קטניות טחונות, סמיך ועדין, שמוגש אצלנו עם אינג׳רה ופלפל חריף טרי. הוא נקודת פתיחה טובה במיוחד למי שמעדיף לוותר על בשר.",
                "אם קשה לבחור, המגשים המשותפים פותרים את הבעיה: הם מגיעים עם כמה תוספות במקביל, כך שאפשר לטעום מגוון בלי להתחייב למנה אחת. זו גם הדרך המסורתית לאכול - כולם מאותו מגש.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
        },
        {
          slug: "vegan-ethiopian-carmel-market",
          title: "אוכל אתיופי טבעוני ליד שוק הכרמל",
          excerpt:
            "המטבח האתיופי הוא אחד המטבחים הידידותיים ביותר לטבעונים - כאן מה שכדאי להזמין בבאלינג׳רה ולמה השילוב כשר-טבעוני-אתיופי נדיר.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-15",
          relatedSlug: "kosher-ethiopian-food-carmel-market",
          body: [
            {
              heading: "למה המטבח האתיופי מתאים לטבעונים",
              paragraphs: [
                "חלק גדול מהמטבח האתיופי המסורתי בנוי ממילא סביב קטניות, ירקות ותבלינים - לא כתחליף לבשר, אלא כבסיס בפני עצמו. התוצאה היא שתפריט טבעוני אתיופי הוא לא גרסה מצומצמת של התפריט הרגיל, אלא חלק מרכזי ממנו.",
                "בבאלינג׳רה זה מתבטא בפועל: יש מגשים טבעוניים ייעודיים לצד המנות הבשריות, והאינג׳רה עצמה - הבסיס של כל ארוחה - מוכנה מקמח טף.",
              ],
            },
            {
              heading: "מה להזמין",
              paragraphs: [
                "המגשים הטבעוניים בנויים סביב מספר תוספות שמגיעות יחד: יש אפשרות ליחיד עם ארבע תוספות טבעוניות לבחירה, ואפשרות זוגית עם שבע תוספות - מגוון של קטניות וירקות מבושלים. בתפריט העסקי יש גם מגש טבעוני ליחיד עם שבע תוספות וסלט קטן.",
                "לצד המגשים אפשר להוסיף מנות כמו שירו, חציל בטחינה אתיופית או סלט הבית. מי שרוצה לטעום מגוון רחב בארוחה אחת ימצא שהמגש המשותף הוא הדרך היעילה ביותר לעשות את זה.",
              ],
            },
            {
              heading: "באלינג׳רה במדריכי הטבעונות של תל אביב",
              paragraphs: [
                "ב-2023 צירף Time Out Israel את באלינג׳רה לרשימת המסעדות הטבעוניות הטובות בתל אביב, אחת משלוש-עשרה מסעדות ברשימה. המדריך מציג אותה כמסעדה כשרה שמתמחה במטבח האתיופי ומתאימה לצמחונים, לטבעונים ולאוכלי בשר כאחד: תבשילי ירקות, מגשי בשר ומבחר רחב של תוספות, הכול עם אינג׳רה מקמח טף. גם Time Out מזכיר שהשם קשור ליחד, לרעיון שהאוכל האתיופי מפגיש בין אנשים, טעמים ותרבות.",
                "Spinach, מדריך אוכל טבעוני עם מדריכי ערים ואפליקציית מפה, נותן לבאלינג׳רה את הציון \"Outstanding for vegans\" ומתאר מקום עם דגש ברור על מגשים ידידותיים לטבעונים ותפריט שמסומן בבירור. המנה שהמדריך ממליץ עליה היא המגש הטבעוני ליחיד, והמגשים, לפי התיאור, מבוססים על עדשים, ירקות ואינג׳רה. לקבוצות שמשלבות טבעונים ואוכלי בשר, Spinach מציע להזמין את המנות הטבעוניות ואת הבשריות בנפרד, וכך בדיוק בנוי התפריט: מגשים טבעוניים ייעודיים לצד המנות הבשריות.",
              ],
            },
            {
              heading: "אינג׳רה ותבשילי קטניות: ההמלצה של אסיף",
              paragraphs: [
                "גם אסיף, המרכז לתרבות האוכל בישראל, ממליץ על באלינג׳רה, בהמלצה של רותי רוסו. ההמלצה מציגה את פאנטה, שמביאה את הטעמים האתיופיים לשולי שוק הכרמל, ומתארת את האינג׳רה החמצמצה לצד הרבה תבשילים לטבול בה, בהם תבשילים של כרוב, תפוחי אדמה ועדשים. תבשילים כאלה, של קטניות וירקות מבושלים, הם מה שמרכיב את המגשים הטבעוניים שתיארנו למעלה.",
                "לפי אסיף, השיתוף כאן מתבקש, והאוכל לא חריף מדי, פרט שכדאי לדעת למי שחושש מחריפות במפגש הראשון עם המטבח האתיופי. רוסו מתארת את המקום כמתאים גם לארוחת צהריים קלה וגם לערב רגוע עם חברים. ומי שמגיע בפעם הראשונה ימצא את הטכניקה של קריעת האינג׳רה ואיסוף התבשילים במדריך איך אוכלים אינג׳רה.",
              ],
            },
            {
              heading: "השילוב הנדיר: כשר וטבעוני",
              paragraphs: [
                "באלינג׳רה היא מסעדה כשרה בשרית, כלומר אין במקום מוצרי חלב כלל. עבור סועדים טבעוניים זה דווקא יתרון: אין סיכון לערבוב עם מוצרי חלב במטבח.",
                "השילוב של מטבח אתיופי, כשרות ואפשרויות טבעוניות רחבות הוא לא צירוף שקל למצוא בתל אביב, ובוודאי לא במרחק הליכה משוק הכרמל.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "Time Out Israel: The best Tel Aviv vegan restaurants (2023)",
              url: "https://www.timeout.com/israel/restaurants/the-best-vegan-restaurants-in-tel-aviv",
            },
            {
              label: "Spinach: Balinjera (2026)",
              url: "https://spinach.guide/venues/balinjera-218425/",
            },
            {
              label: "אסיף - המרכז לתרבות האוכל בישראל: באלינג׳רה, בהמלצת רותי רוסו",
              url: "https://asif.org/en/restaurants/balinjera/",
            },
          ],
        },
        {
          slug: "how-to-eat-injera",
          title: "איך אוכלים אינג׳רה? מדריך קצר לביקור הראשון",
          excerpt:
            "קורעים, צובטים ואוספים: איך אוכלים אינג׳רה בידיים, באיזו יד נהוג להשתמש ומה מגיע לשולחן בארוחה אתיופית משותפת. מדריך קצר לביקור הראשון.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-28",
          relatedSlug: "injera-heart-of-meal",
          body: [
            {
              heading: "מה מגיע לשולחן",
              paragraphs: [
                "אינג׳רה אוכלים בידיים, וברוב המקרים ממגש אחד לכל השולחן. בתפריט שלנו יש מגשי אינג׳רה ליחיד, לזוג ולשלושה סועדים, טבעוניים ובשריים, וכולם נאכלים באותה דרך.",
                "בארוחה אתיופית מסורתית לא מגיעה צלחת אישית לכל סועד. במקום זה מגיע מגש גדול ומשותף: האינג׳רה נפרשת עליו, והתבשילים השונים מונחים עליה בערימות נפרדות, כל אחת בצבע ובטעם משלה.",
                "לצד המגש מגיעות בדרך כלל אינג׳רות נוספות, מגולגלות או מקופלות. אלה כלי העבודה: מהן קורעים את החתיכות שאיתן אוכלים.",
              ],
            },
            {
              heading: "איך אוכלים אינג׳רה, צעד אחר צעד",
              paragraphs: [
                "מתחילים בשטיפת ידיים, כי מכאן והלאה הן הסכו״ם. קורעים ביד ימין חתיכה קטנה מהאינג׳רה המגולגלת, מניחים אותה על אחד התבשילים, צובטים איתה קצת ממנו ומכניסים הכול לפה בביס אחד. אחר כך קורעים חתיכה חדשה ועוברים לתבשיל הבא.",
                "אין סדר קבוע. אפשר לשלב שני תבשילים באותו ביס ולחזור למה שאהבתם. ואל תוותרו על האינג׳רה שבתחתית המגש: לפי מגזין האוכל Food Republic אוכלים גם אותה, אחרי שספגה את טעמי התבשילים.",
              ],
            },
            {
              heading: "נימוסי שולחן: יד ימין, מגש אחד וגורשה",
              paragraphs: [
                "במדריך Rough Guides כתוב שבאתיופיה כולם חולקים צלחת אחת ואוכלים ביד ימין בלבד. The Cultural Atlas מוסיף שלא אוכלים ולא מעבירים אוכל ביד שמאל לבדה, ושלפעמים מביאים לאורחים קערה לשטיפת ידיים עד השולחן.",
                "גם למגש משותף יש גבולות. לפי מעריב, ראש המשפחה בוצע ראשון ומגיש את הביס הראשון לאם המשפחה, ורק אחר כך לשאר. משם כל אחד אוכל מהצד שלו במגש, ולא גולש לצד של השכן. ומה עם צלחת נפרדת? אלעזר טמנו מספר באתר אסיף שבתרבות האתיופית מנות אישיות נחשבות לא מנומסות, אבל שהמנהג השתנה עם הזמן והמקום.",
                "ואם מישהו מושיט ביס היישר לפה שלכם, זו גורשה. פירוש המילה באמהרית הוא מלוא הפה, כך לפי Hadassah Magazine, שבו השפית בי־ג׳יי ברהני מתארת את המחווה כהכנסת אורחים: לתת לאורח את הביס הכי טוב, מקצות האצבעות. לפי The Cultural Atlas זה אות של כבוד, ומנומס לחייך ולקבל.",
              ],
            },
            {
              heading: "מה להזמין בפעם הראשונה",
              paragraphs: [
                "מי שרוצה לטעום מהכול יתחיל במגש. באלינג׳רה ליחיד טבעונית מגיעה עם 4 תוספות לבחירה, והזוגית הטבעונית עם 7, ממגוון קטניות וירקות מבושלים. בזוגית הבשרית בוחרים 2 סוגי בשר, ומקבלים איתם 2 אינג׳רות, 4 תוספות צמחוניות וסלט קטן. באתם שלושה? פסטיבל באלינג׳רה מתאים ל-3 סועדים.",
                "מעדיפים מנה אחת? השירו הוא התחלה עדינה, ומגיע עם אינג׳רה ופלפל חריף טרי. את הסיגה וואט, תבשיל בקר, מזמינים חריף או לא חריף. הדורו וואט, תבשיל עוף עם ביצה, הוא מנה חריפה.",
              ],
            },
            {
              heading: "כמה דברים שכדאי לדעת",
              paragraphs: [
                "אם זו הפעם הראשונה, כדאי להתחיל בביסים קטנים ולהכיר את רמות החריפות. חלק מהתבשילים פיקנטיים יותר מאחרים, ואפשר לשאול אותנו מה חריף ומה עדין לפני שמזמינים.",
                "והכי חשוב: אכילה מאותו מגש היא לא רק טכניקה אלא הרעיון עצמו. זו הסיבה שהמסעדה נקראת באלינג׳רה: לאכול ביחד.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
            {
              label: "Rough Guides: אוכל ושתייה באתיופיה",
              url: "https://www.roughguides.com/destinations/africa/ethiopia/eating-and-drinking",
            },
            {
              label: "The Cultural Atlas: Ethiopian Culture - Etiquette",
              url: "https://theculturalatlas.org/ethiopian-culture/ethiopian-culture-etiquette",
            },
            {
              label: "מעריב: מאתיופיה באהבה - הצצה טעימה למטבח האתיופי לרגל חג הסיגד (2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "אסיף - המרכז לתרבות האוכל בישראל: האינג׳רה של אלעזר טמנו",
              url: "https://asif.org/en/recipes/injera-ethiopian-flatbread/",
            },
            {
              label: "Hadassah Magazine: An Ethiopian 'Mouthful' From Beejhy Barhany (2025)",
              url: "https://www.hadassahmagazine.org/2025/02/20/an-ethiopian-mouthful-from-beejhy-barhany/",
            },
          ],
        },
        {
          slug: "injera-gluten-free",
          title: "האם אינג׳רה ללא גלוטן? טף, חיטה ומה לבדוק",
          excerpt:
            "טף הוא דגן ללא גלוטן, והאינג׳רה שלנו מוכנה טרייה מקמח טף. מה בכל זאת מכיל גלוטן בתפריט, ומתי כדאי להתקשר אלינו לפני שמגיעים.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-09-29",
          relatedSlug: "vegan-ethiopian-carmel-market",
          body: [
            {
              heading: "טף - הדגן שמאחורי האינג׳רה",
              paragraphs: [
                "טף הוא דגן קטן שגדל באתיופיה במשך דורות, והוא הבסיס המסורתי לאינג׳רה. בניגוד לחיטה, שיפון ושעורה, הטף אינו מכיל גלוטן באופן טבעי.",
                "האינג׳רה בבאלינג׳רה מוכנה טרייה מקמח טף. לכן היא עצמה נטולת גלוטן - וזו לא התאמה מיוחדת שעשינו, אלא פשוט הדרך המסורתית להכין אותה.",
              ],
            },
            {
              heading: "מה כן מכיל גלוטן בתפריט",
              paragraphs: [
                "חשוב להיות מדויקים: העובדה שהאינג׳רה נטולת גלוטן לא אומרת שכל התפריט כזה. הדאבו, למשל, הוא לחם אתיופי רגיל על בסיס חיטה. גם סלט הנפרו מבוסס על חיטה.",
                "לכן ההמלצה הפשוטה היא: אם אתם נמנעים מגלוטן, הזמינו את המנות שמוגשות על אינג׳רה וּותרו על הדאבו ועל סלט הנפרו.",
              ],
            },
            {
              heading: "אם יש לכם רגישות משמעותית",
              paragraphs: [
                "המידע כאן מתייחס למרכיבים של המנות עצמן. אם מדובר ברגישות רפואית משמעותית או בצליאק, אנחנו ממליצים להתקשר אלינו לפני ההגעה ולשאול ישירות - כך נוכל לענות לכם בדיוק לגבי המנה שמעניינת אתכם.",
                "עדיף לשאול מראש מאשר להסתמך על הנחה כללית, וישמח אותנו לעזור לכם לבחור.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
        },
        {
          slug: "ethiopian-coffee-buna",
          title: "בונה: הקפה האתיופי וטקס הקפה המסורתי",
          excerpt:
            "בונה פירושו קפה באמהרית. על מקור הקפה באתיופיה, על טקס הקפה המסורתי שם, ומה מוגש אצלנו: בונה בכוס, קנקן בונה לשולחן ותה תבלינים.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-01",
          relatedSlug: "how-to-eat-injera",
          body: [
            {
              heading: "מה זה בונה?",
              paragraphs: [
                "בונה פירושו קפה באמהרית. אבל באתיופיה הקפה הוא לא רק משקה אלא הזדמנות חברתית - משהו שעושים יחד, לאט, לא בדרך החוצה.",
                "כפי שמתארת כתבה בטיים אאוט תל אביב, המילה משמשת גם למפגש שסביב הקפה: ישיבה שבה בני המשפחה או הקהילה מכינים ושותים קפה יחד, לפעמים במשך שעות.",
              ],
            },
            {
              heading: "אתיופיה ומקור הקפה",
              paragraphs: [
                "מחקר שמצוטט ב-NPR, בהובלת חוקרת הגנטיקה של הקפה סרדה קרישנן, ממקם את מקור הקפה באתיופיה ובדרום סודן, שם גדלים הזנים המגוונים ביותר. לדבריה, עוד לפני שהקפה התפשט לתימן ומשם לעולם, שתיית קפה הייתה באתיופיה אירוע משותף.",
                "הגרדיאן מכנה את אזור קאפה לב הקפה של אתיופיה, ומציין שהאזור טוען שהוא מקום הולדתו של פול הערביקה. גם Food Republic כותב שקפה ערביקה הוא צמח מקומי באתיופיה, שעדיין גדל בה בר. טיים אאוט מוסיפה שרבים מאמינים שגם המילה קפה עצמה באה מהשם קאפה.",
                "ויש גם אגדה: רועה עזים בשם קאלדי ראה שהעזים שלו מתמלאות מרץ אחרי שאכלו מפירות הקפה, וטעם מהם בעצמו. גם טיים אאוט וגם הגרדיאן מספרים את הסיפור הזה כאגדה.",
              ],
            },
            {
              heading: "טקס הקפה האתיופי, שלב אחר שלב",
              paragraphs: [
                "טקס הקפה הוא מסורת של הבית האתיופי. לפי טיים אאוט ולפי Cultural Atlas, בדרך כלל מי שמנהלת אותו היא אשת הבית, ו-Cultural Atlas מוסיף שזה תפקיד שנחשב מכובד. בתיאור של NPR קוראים לשכנים ומקטירים קטורת לבונה, וגם Cultural Atlas מתאר קטורת שבוערת ברקע. ב-Food Republic מתואר שולחן שמפזרים עליו עשב טרי, כדי להזכיר את הטבע שבחוץ.",
                "הפולים מגיעים ירוקים, והקלייה נעשית מול האורחים, כפי ש-Cultural Atlas מתאר: על אש פתוחה, כמו בכתבה של הגרדיאן מקאפה, או על מחבת שטוחה מברזל יצוק, כמו בתיאור של NPR. לפי טיים אאוט מעבירים את הפולים הקלויים בין האורחים, כדי שכולם יריחו את ארומת הקלייה. אחר כך טוחנים את הפולים ביד, במכתש ועלי.",
                "את הקפה מבשלים בג׳בנה, קנקן חרס עם צוואר ארוך וצר. לפי NPR מרתיחים בה את הקפה הטחון, ולפי הגרדיאן הקפה מוכן כשהוא רותח וכמעט גולש.",
                "מגישים אותו בכוסות קטנות. Food Republic מתאר הגשה עם סוכר, והגרדיאן כותב שבחלק גדול מאתיופיה שותים אותו מתוק מאוד, אבל באזור קאפה רוב האנשים מעדיפים אותו בלי סוכר. לצד הקפה יש משהו לנשנש: הגרדיאן מזכיר לחם וקולו, גרגרים קלויים, וטיים אאוט מזכירה פופקורן. לפי הגרדיאן כל התהליך נמשך כשעה, ולפי Cultural Atlas לפחות שעה.",
              ],
            },
            {
              heading: "שלושה סבבים",
              paragraphs: [
                "הקפה נמזג שלוש פעמים מאותו קפה טחון, וכל סבב חלש מקודמו. לפי NPR הסבב הראשון כהה וחזק, את השני מדללים במים ומרתיחים שוב, והשלישי כבר קרוב לחליטה.",
                "לכל סבב יש שם. בטיים אאוט השמות נכתבים ארבול, טונה וברכה, וב-Cultural Atlas הם מופיעים כ-abol, tonna ו-baraka.",
                "יש גם כללי נימוס. לפי Cultural Atlas, בכל סבב מוזגים קודם למבוגר ביותר, ולא מקובל לקום וללכת אחרי הסבב הראשון. לפי הגרדיאן, לא להציע שלוש כוסות נחשב לא מנומס.",
                "טיים אאוט מסכמת שהזמנה לטקס היא סימן של ידידות וכבוד, ושמי שמוזמן מתבקש להאט ולא למהר. לפי הכתבה, באתיופיה כמעט חובה לערוך אותו כשמגיעים אורחים, בכל שעה. ובתיאור של NPR, בעל בית קפה בוושינגטון אומר שהקפה הוא לא רק לשתייה: העיקר הוא החלק החברתי, שבו אפשר לדבר על הכול.",
              ],
            },
            {
              heading: "בונה בבאלינג׳רה",
              paragraphs: [
                "חשוב לומר: אצלנו אין טקס קפה. מה שיש הוא הבונה עצמו, בשתי דרכים, כמו בתפריט: כוס בונה - קפה אתיופי, או ג׳בנה - קנקן בונה לשולחן, למי שרוצה לשבת עם הקפה לאורך זמן או לחלוק אותו עם עוד אנשים סביב השולחן.",
                "לצד הקפה יש גם שי, תה תבלינים, עם ג׳ינג׳ר או בלי - אפשרות טובה למי שמעדיף תה על פני קפה.",
                "הכי טבעי להזמין בסוף הארוחה. אחרי מגש משותף, הקפה הוא מה שמאריך את הישיבה עוד קצת. גם בכתבה של מעריב על המטבח האתיופי, קפה שחור הוא אחת הדרכים לסיים ארוחה, לצד תה עם דבש או טאג׳, ליקר דבש.",
                "אם אתם מגיעים בקבוצה, הקנקן הוא הבחירה ההגיונית: הוא מתאים לשיתוף, בדיוק כמו שאר הארוחה. עוד על השולחן המשותף כתבנו ב״איך אוכלים ביחד בבאלינג׳רה״, ואנחנו מחכים לכם בכרם התימנים, ליד שוק הכרמל.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "טיים אאוט תל אביב: בונה בונה (2019)",
              url: "https://timeout.co.il/בונה-בונה/",
            },
            {
              label: "NPR (דרך NHPR): East Africa is responsible for America's favorite morning brew (2022)",
              url: "https://www.nhpr.org/2022-03-08/east-africa-is-responsible-for-americas-favorite-morning-brew",
            },
            {
              label: "הגרדיאן (דרך Yahoo News): 'It's rude not to offer three cups' (2024)",
              url: "https://uk.news.yahoo.com/rude-not-offer-three-cups-040010556.html",
            },
            {
              label: "The Cultural Atlas: Ethiopian Culture - Etiquette (2025)",
              url: "https://theculturalatlas.org/articles/a8dd883c-565f-45b7-bed2-c9a44f7011ea",
            },
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
            {
              label: "מעריב: מאתיופיה באהבה - הצצה טעימה למטבח האתיופי לרגל חג הסיגד (2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
          ],
        },
        {
          slug: "kerem-hateimanim-guide",
          title: "כרם התימנים ושוק הכרמל - איפה אנחנו נמצאים",
          excerpt:
            "השכונה שבה נמצאת באלינג׳רה היא אחת הפינות המעניינות בתל אביב. קצת רקע על האזור ואיך משלבים ביקור.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-15",
          relatedSlug: "eat-together-balinjera",
          body: [
            {
              heading: "השכונה",
              paragraphs: [
                "כרם התימנים היא שכונה ותיקה בלב תל אביב, צמודה לשוק הכרמל. הרחובות בה צרים יותר מהסביבה, והאופי שלה שונה מהשדרות הגדולות שמסביב - היא שקטה יחסית, למרות שהיא נמצאת ממש במרכז.",
                "האזור התפתח עם השנים לאחד המקומות המגוונים בעיר מבחינת אוכל, עם מטבחים ממסורות שונות זה לצד זה. באלינג׳רה יושבת בדיוק בנקודה הזו, בפאתי השוק.",
              ],
            },
            {
              heading: "לשלב עם ביקור בשוק",
              paragraphs: [
                "שוק הכרמל נמצא במרחק הליכה קצר, וזה משלב טוב: סיור בשוק הוא חוויה אינטנסיבית של צבעים, רעש וריחות, וארוחה אתיופית אחריו היא שינוי קצב נעים - יושבים, האוכל מגיע על מגש אחד, והקצב נרגע.",
                "אם אתם מתכננים את היום, כדאי לזכור ששעות הפעילות של השוק ושל המסעדה לא זהות. שווה לבדוק את שעות הפתיחה שלנו מראש, במיוחד בימי שישי.",
              ],
            },
            {
              heading: "למבקרים מחוץ לעיר",
              paragraphs: [
                "למי שמגיע לתל אביב לביקור, האזור הזה נוח כנקודת עצירה: הוא מרכזי, קרוב לחוף, ומאפשר לשלב כמה דברים באותו יום בלי לנסוע.",
                "ואם מחפשים משהו שהוא לא המטבח הישראלי הרגיל, מטבח אתיופי הוא בדיוק הסוג של הפסקה שכדאי לשלב באמצע.",
              ],
            },
            {
              heading: "מה כותבים המדריכים על אוכל ליד שוק הכרמל",
              paragraphs: [
                "מדריכי טיולים ואוכל חוזרים שוב ושוב לסמטאות שבין השוק לכרם התימנים. דניאל הרשברג, שכתב ב-2024 באתר Travel Insighter מדריך לשש מסעדות ליד שוק הכרמל וכרם התימנים, טוען שרבות מהמסעדות הטובות של תל אביב מסתתרות דווקא ברחובות הצדדיים. הוא מתאר שילוב של בתי קפה עם שולחנות בחוץ ומקומות נסתרים יותר, מטבח תל אביבי של מנות לחלוק ותוצרת טרייה, ומזהיר שבחלק מהמקומות התפריט משתנה מיום ליום.",
                "Time Out Israel, במדריך שלו למסעדות אתניות שנמצאות מתחת לרדאר, מחפש את הצד השני של הסצנה: לא שפים מפורסמים, אלא מסעדות משפחתיות פשוטות שבהן נשמרים מתכונים של קהילות יהודיות מכל העולם, כפי שעברו מדור לדור. שתיים משבע המסעדות ברשימה נמצאות בכרם התימנים: באלינג׳רה האתיופית, ושמעון מלך המרקים, מסעדה תימנית בשכונה שלפי המדריך צמודה לשוק. זו תמונה טובה של השכונה: מטבחים ממסורות שונות, זה לצד זה.",
              ],
            },
            {
              heading: "באלינג׳רה במדריכים",
              paragraphs: [
                "ב-Travel Insighter באלינג׳רה היא אחת משש המסעדות ברשימה. הרשברג, שלדבריו בילה זמן רב באתיופיה, מזכיר שכ-2.5% מאוכלוסיית ישראל הם ממוצא יהודי-אתיופי, ולכן לדעתו ישראל היא אחד המקומות הטובים בעולם לטעום אוכל אתיופי איכותי. על האינג׳רה שלנו הוא כותב שהיא מחזירה אותו לטעמים של הרמות האתיופיות, עם רעננות ישראלית.",
                "ISRAEL21c פרסם ב-2022 רשימה של עשר מסעדות אתיופיות מומלצות בישראל, ובאלינג׳רה פותחת אותה. הכתבה ממקמת אותנו בין כרם התימנים לשוק הכרמל, ומזכירה לצד מנות מסורתיות כמו טיבס באלינג׳רה גם מנות עם השפעה ישראלית, כמו חציל בטחינה אתיופית. כמו הבלוג Delicious Israel ב-2020, גם ISRAEL21c מציין שהמטבח האתיופי עדיין לא נכנס לזרם המרכזי של האוכל הישראלי.",
                "Delicious Israel מתאר את באלינג׳רה כמסעדה מסורתית וחמה ברחובות השקטים של כרם התימנים, ליד שוק הכרמל, שמנגישה את המטבח האתיופי לדוברי עברית ולדוברי אנגלית כאחד. לפי הבלוג רוב המנות צמחוניות וטבעוניות, עם כמה מנות בשר, ולקבוצה הוא ממליץ על פסטיבל באלינג׳רה, המגש הגדול לשיתוף. ב-Time Out Israel פאנטה מספרת שהמתכונים של אמה הם הבסיס לתפריט, ושהיא רצתה ״להיות שגרירה, לפתוח לאנשים את הראש״.",
                "מי שמחפש מסעדה כשרה ליד השוק ימצא את פרטי הכשרות במאמר על מסעדה כשרה ליד שוק הכרמל, ואת הצד הטבעוני של התפריט במאמר על אוכל אתיופי טבעוני ליד השוק.",
              ],
            },
          ],
          relatedLink: { label: "לעמוד האירועים", path: "/events" },
          sources: [
            {
              label: "Travel Insighter: 6 Best Restaurants by the Carmel Market and Kerem Hateimanim, Tel Aviv (2024)",
              url: "https://travelinsighter.com/best-restaurants-carmel-market-kerem-hateimanim-tel-aviv/",
            },
            {
              label: "Time Out Israel: An insider guide to Israel's under-the-radar ethnic eateries (2018)",
              url: "https://www.timeout.com/israel/restaurants/an-insider-guide-to-israels-under-the-radar-ethnic-eateries",
            },
            {
              label: "ISRAEL21c: Spice up your life - 10 best Ethiopian eateries in Israel (2022)",
              url: "https://archive.israel21c.org/spice-up-your-life-10-best-ethiopian-eateries-in-israel/",
            },
            {
              label: "Delicious Israel: Ethiopian Restaurants in Tel Aviv (2020)",
              url: "https://www.deliciousisrael.com/blog/2020/2/10/ethiopian-restaurants-in-tel-aviv-erp43",
            },
          ],
        },
        {
          slug: "sigd-ethiopian-jewish-holiday",
          title: "חג הסיגד: מה זה, מתי חל ואיך מציינים",
          excerpt:
            "סיגד הוא החג של יהודי אתיופיה, שחל בכ״ט בחשוון, 50 יום אחרי יום כיפור: צום, תפילה על הר מול ירושלים וארוחה משותפת בסוף.",
          publishedAt: "2026-09-29",
          modifiedAt: "2026-12-01",
          relatedSlug: "ethiopian-jewish-beta-israel-food",
          body: [
            {
              heading: "מה זה סיגד?",
              paragraphs: [
                "סיגד הוא חג של קהילת ביתא ישראל, יהודי אתיופיה, שחל בכ״ט בחשוון - חמישים יום אחרי יום כיפור. השם מגיע מגעז, השפה הליטורגית העתיקה של אתיופיה, ופירושו השתחוויה. במרכז החג עומדים חידוש הברית בין העם לאלוהיו והכמיהה לירושלים, שליוותה את הקהילה לאורך דורות רבים באתיופיה.",
                "ב-2008 הכירה הכנסת בסיגד כחג לאומי של מדינת ישראל, ומאז מתקיים בירושלים טקס ממלכתי מרכזי. ב-2026 חל הסיגד ביום שני, 9 בנובמבר, והחג התחיל בערב שלפני כן.",
              ],
            },
            {
              heading: "איך מציינים את החג",
              paragraphs: [
                "באתיופיה נהגו לצום ביום הסיגד, ללבוש בגדים לבנים ולעלות אל ההר הגבוה שבסביבה. על ההר קראו הקסים, מנהיגי הקהילה הרוחניים, מתוך האורית - כתבי הקודש של ביתא ישראל - ונשאו תפילות שבהן חזרה שוב ושוב הכמיהה לשוב לירושלים.",
                "בישראל התפילה המרכזית מתקיימת בטיילת ארמון הנציב בירושלים, מנקודה שממנה נשקף הר הבית. בני הקהילה מגיעים לשם מכל הארץ, וכך מה שהיה פעם כמיהה רחוקה הפך למפגש בעיר עצמה.",
              ],
            },
            {
              heading: "סוף הצום: ארוחה משותפת",
              paragraphs: [
                "הצום של הסיגד מסתיים בצהריים, ואחריו מגיעים הריקודים והארוחה החגיגית. באתיופיה נהגו לערוך סעודה גדולה ומשותפת לכל הקהילה; בישראל כל משפחה עורכת את הסעודה שלה.",
                "זה גם הרגע שבו המטבח האתיופי-יהודי מדבר בשפה המוכרת לנו ביותר: שולחן אחד, אינג׳רה טרייה במרכז ותבשילים שחולקים יחד. בבאלינג׳רה, ששמה עצמו פירושו לאכול ביחד, זה הרעיון שמלווה אותנו כל השנה, בכרם התימנים ליד שוק הכרמל.",
              ],
            },
          ],
          relatedLink: { label: "הכירו את הסיפור שלנו", path: "/about" },
        },
        {
          slug: "ethiopian-jewish-beta-israel-food",
          title: "אוכל אתיופי-יהודי: המטבח של ביתא ישראל",
          excerpt:
            "איך אכלו יהודי אתיופיה: בשר משחיטת הקסים ובעיקר לחג, דאבו ודורו וואט לשבת, ומה השתנה בישראל.",
          publishedAt: "2026-10-27",
          modifiedAt: "2026-12-01",
          relatedSlug: "abayudaya-menu-hidden-communities",
          body: [
            {
              heading: "מי הם ביתא ישראל",
              paragraphs: [
                "ביתא ישראל הוא השם של הקהילה היהודית של אתיופיה. את חייה הדתיים הובילו הקסים, כוהני הדת, שהיו ההנהגה הרוחנית העליונה של הקהילה. ספר התורה נקרא בשפתם אורית, ולקהילה יש חג משלה, הסיגד, שחל בכ״ט בחשוון.",
                "במבט ראשון המטבח של ביתא ישראל דומה למטבח האתיופי שכולם מכירים: אינג׳רה, תבשילים שמתבשלים לאט ותבלינים חמים. מה שמייחד אותו הם כללי הכשרות כפי שנשמרו בקהילה: מי שוחט, מתי אוכלים בשר ומה מכינים לשבת.",
              ],
            },
            {
              heading: "בשר, שחיטה והקסים",
              paragraphs: [
                "בקהילה הקפידו מאוד על מקור הבשר. כפי שסיפרה חנה טמנו למעריב, המבוגרים בעדה מקפידים על מקור החלב והבשר, ואת הבשר הם קונים רק משחיטה של הקסים.",
                "בשר גם לא היה מאכל של יום-יום. לפי סקירה של ספרה של החוקרת חגר סלמון על מקומו של הבשר בחיי ביתא ישראל, באירועים חגיגיים נשחטה פרה אחת לפי כללי השחיטה הכשרה. הבשר היה חלק מהחג, לא מהשגרה.",
              ],
            },
            {
              heading: "שבת: דאבו ודורו וואט",
              paragraphs: [
                "השבת הייתה שיא השבוע, גם במטבח. לשבת ולחגים אפו דאבו, לחם מתובל וממותק מעט בדבש. דורו וואט, תבשיל עוף עם ביצים קשות, נחשב למנה חגיגית נפוצה בשולחן השבת.",
                "כמו בכל בית ששומר שבת, את האוכל מכינים מראש, לפני כניסת השבת. אסיף, המרכז לתרבות האוכל בישראל, מתאר את הדורו וואט כקלאסיקה של שבת אתיופית: עוף וביצים ברוטב עגבניות עשיר, מתובל בג׳ינג׳ר ובבירברי.",
              ],
            },
            {
              heading: "מה השתנה בישראל",
              paragraphs: [
                "עם העלייה לישראל השתנו גם הרגלי המטבח. לפי הסקירה על ספרה של סלמון, בישראל ברוב המקרים לא ניתן היה להמשיך במנהג השחיטה הקהילתית שהיה נהוג באתיופיה.",
                "גם המטבח האתיופי עצמו מצא את מקומו בישראל לאט. ב-2015 עדיין כתב מגזין Moment שלמרות שבני הקהילה חיים בישראל כבר עשרות שנים, האוכל האתיופי רק מתחיל לתפוס מקום בסצנה הקולינרית הישראלית.",
              ],
            },
            {
              heading: "מהמטבח של אמא לכרם התימנים",
              paragraphs: [
                "פאנטה, ילידת אתיופיה, חזרה למתכונים של אמה והקימה את באלינג׳רה: מטבח אתיופי-יהודי כשר בכרם התימנים, ליד שוק הכרמל. הכשרות היא של רבנות תל אביב, והמסעדה פועלת כמסעדה בשרית, בלי מוצרי חלב במקום.",
                "בתפריט תמצאו את המנות שהוזכרו כאן: דורו וואט, דאבו (לחם אתיופי מתובל) ואינג׳רה טרייה מקמח טף, לצד מגשים טבעוניים ובשריים. והסיגד הוא תזכורת טובה לרעיון שמאחורי השם שלנו: לפתוח את השולחן ולאכול ביחד.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "משרד החינוך, פורטל פופ: יהדות אתיופיה",
              url: "https://pop.education.gov.il/tchumey_daat/moledet_hevra_ezrahut/yesodi/noseem_nilmadim/yehadut_ethiopia/",
            },
            {
              label: "מעריב: מאתיופיה באהבה - הצצה טעימה למטבח האתיופי לרגל חג הסיגד (2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "Sephardic Horizons: סקירה של הנרי שוורץ על Meat Matters מאת חגר סלמון (2023)",
              url: "https://sephardichorizons.org/Volume14/Issue3-4/Schwarcz.html",
            },
            {
              label: "Moment Magazine: Talk of the Table - Ethiopian Food (2015)",
              url: "https://momentmag.com/talk-of-the-table-ethiopian-food/",
            },
            {
              label: "אסיף - המרכז לתרבות האוכל בישראל: הדורו וואט של אלעזר טמנו",
              url: "https://asif.org/en/recipes/traditional-doro-wat-ethiopian-shabbat-chicken-stew/",
            },
          ],
        },
        {
          slug: "doro-wat-ethiopian-chicken-stew",
          title: "מה זה דורו וואט? תבשיל העוף החגיגי של אתיופיה",
          excerpt:
            "דורו וואט הוא תבשיל עוף אתיופי עם ביצה קשה, הרבה בצל ובירברי. ממה הוא עשוי, למה הוא מנה של חג ושל שבת, ובמה הוא שונה מסיגה וואט.",
          publishedAt: "2026-10-27",
          modifiedAt: "2026-12-28",
          relatedSlug: "ethiopian-catering-events-tel-aviv",
          body: [
            {
              heading: "מה זה דורו וואט?",
              paragraphs: [
                "דורו וואט הוא מאכל אתיופי חגיגי: תבשיל עוף סמיך, אדום וחריף עם ביצים קשות, שמוגש על אינג׳רה. תמצאו אותו גם בתפריט שלנו. דורו פירושו עוף באמהרית, והמילה וואט היא השם הכללי לתבשיל אתיופי שמתבשל לאט. את השם כותבים בכמה דרכים: בעברית דורו וואט או דורו ווט, ובאנגלית doro wat, doro wot ולפעמים במילה אחת, dorowat.",
                "זו אחת המנות המוכרות ביותר של המטבח האתיופי. אוכלים אותה בידיים: קורעים חתיכת אינג׳רה ואוספים איתה את התבשיל.",
              ],
            },
            {
              heading: "בצל, בירברי וביצה",
              paragraphs: [
                "הבסיס של דורו וואט הוא כמות גדולה של בצל, שמתבשל לאט עד שהוא מצטמצם. במתכון של SBS הבצל מתבשל כשעה, עד שנפחו קטן בשני שלישים. בכתבה של NPR על ארוחת חג המולד האתיופית מתואר בישול של כארבעה קילו בצל קצוץ לכל תרנגול.",
                "מגזין Saveur הצטרף למשפחה באדיס אבבה בהכנות לפסחא. אם המשפחה עמדה ליד הסיר וערבבה בצל במשך שעה וחצי, ורק אז הוסיפה את המרכיב הבא. הבן שלה, שף בעצמו, סיכם את העניין: רבים חושבים שדורו וואט הוא מנה של עוף, ובעצם הוא מנה של בצל.",
                "הצבע והחריפות מגיעים מבירברי, תערובת התבלינים והצ׳ילי האתיופית. הביצים הקשות מצטרפות אחרונות. ב-SBS ממליצים לחרוץ אותן קודם, כדי שטעם הרוטב ייכנס פנימה.",
              ],
            },
            {
              heading: "תרנגול, חג ושבת",
              paragraphs: [
                "אצל הנוצרים האתיופים-אורתודוקסים דורו וואט הוא מנת הדגל של חג המולד, שחל ב-7 בינואר אחרי צום טבעוני של 40 יום. בשאר ימות השנה מבשלים אותו מתרנגולת, אבל לחג, לפי NPR, לוקחים דווקא תרנגול וחותכים אותו ל-12 חלקים בדיוק, כנגד 12 השליחים.",
                "גם בפסחא זו המנה המרכזית. לפי Saveur, מתחילים לבשל אותה כבר בערב שלפני החג, והיא נשמרת לארוחת הצהריים החגיגית. על משמעות הביצים יש יותר מפירוש אחד: ב-Saveur תריסר הביצים מייצגות את השליחים, וב-NPR מוזכר שיש מי שרואים בהן סמל לנצח.",
                "אצל ביתא ישראל, יהודי אתיופיה, המנה החגיגית הזו שייכת לשבת. מגזין Moment מספר שבימות השבוע אכלו לעיתים קרובות תבשילים של גרגירי חומוס, ובשבת העוף בסיר היה לא פעם הסימן לחגיגה. גם אסיף, המרכז לתרבות האוכל בישראל, מגדיר אותו קלאסיקה של שבת. ולפי Hadassah Magazine, בילדותה המוקדמת של השפית בי־ג׳יי ברהני, בטיגראי שבאתיופיה, אמה הייתה מבשלת דורו וואט לקראת שבת.",
              ],
            },
            {
              heading: "איך מגישים ואוכלים דורו וואט",
              paragraphs: [
                "לדורו וואט שמור המקום באמצע. בארוחת הפסחא שמתוארת ב-Saveur ריפדו סלסלה רחבה ביריעות אינג׳רה, הניחו אותו בדיוק במרכז וערמו סביבו את שאר התבשילים. את התבשיל אספו באצבעות, עם אינג׳רה קרועה במקום סכו״ם. גם במעריב הוא מופיע כחלק משולחן שלם: על אותה אינג׳רה מונחים לצדו תבשילי עדשים, תפוחי אדמה וסלק.",
                "יש גם סדר. לפי Food Republic, המסורת היא להתחיל מהרוטב ומהביצים, יחד עם האינג׳רה, ורק אחר כך לעבור לנתחי העוף.",
                "בבאלינג׳רה הדורו וואט מוגש כתבשיל עוף עם ביצה, בצל, שום ותיבול חריף, יחד עם שתי תוספות טבעוניות. נסו אותו באותו סדר: קודם רוטב וביצה, אחר כך עוף. ואם עוד לא אכלתם אינג׳רה, כדאי להציץ לפני הביקור במדריך איך אוכלים אינג׳רה כאן בבלוג.",
              ],
            },
            {
              heading: "דורו וואט במטבח כשר",
              paragraphs: [
                "במתכונים האתיופיים הקלאסיים מבשלים את הדורו וואט עם ניטר קיבה, חמאה מזוקקת ומתובלת. במטבח כשר אי אפשר לבשל עוף בחמאה, ולכן בגרסאות כשרות מחליפים אותה, למשל בשמן. כך במתכון השבת של אלעזר טמנו באסיף, שמבוסס על שמן זית.",
                "באלינג׳רה היא מסעדה בשרית בכשרות רבנות תל אביב, בלי מוצרי חלב במקום, כך שהדורו וואט אצלנו מוכן בלי חמאה.",
              ],
            },
            {
              heading: "דורו וואט או סיגה וואט?",
              paragraphs: [
                "שני התבשילים קרובים, רק שבסיגה וואט הבשר הוא בקר. ההבדל המעשי בתפריט שלנו הוא החריפות: את הסיגה וואט אפשר להזמין חריף או לא חריף, והדורו וואט מוגש בתיבול חריף.",
                "אם אתם באים בקבוצה, כדאי להזמין כמה תבשילים ולחלוק אותם יחד על השולחן.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "אסיף - המרכז לתרבות האוכל בישראל: הדורו וואט של אלעזר טמנו",
              url: "https://asif.org/en/recipes/traditional-doro-wat-ethiopian-shabbat-chicken-stew/",
            },
            {
              label: "SBS Food: Ethiopian red chicken stew (doro wat)",
              url: "https://www.sbs.com.au/food/recipe/ethiopian-red-chicken-stew-doro-wat/lyek5gvu8",
            },
            {
              label: "NPR (דרך KBIA): A 40-Day Vegan Fast, Then, At Last, A January Christmas Feast (2015)",
              url: "https://www.kbia.org/2015-01-01/a-40-day-vegan-fast-then-at-last-a-january-christmas-feast",
            },
            {
              label: "Saveur: This Epic Meat Feast Is How Ethiopians Celebrate Easter (2019)",
              url: "https://www.saveur.com/meat-feast-ethiopian-easter/",
            },
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
            {
              label: "Hadassah Magazine: An Ethiopian 'Mouthful' From Beejhy Barhany (2025)",
              url: "https://www.hadassahmagazine.org/2025/02/20/an-ethiopian-mouthful-from-beejhy-barhany/",
            },
            {
              label: "מעריב: מאתיופיה באהבה - הצצה טעימה למטבח האתיופי לרגל חג הסיגד (2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "Moment Magazine: Talk of the Table - Ethiopian Food (2015)",
              url: "https://momentmag.com/talk-of-the-table-ethiopian-food/",
            },
          ],
        },
        {
          slug: "siga-wat-tibs-ethiopian-stew",
          title: "סיגה וואט וטיבס אתיופי: תבשיל בקר מול בשר מוקפץ",
          excerpt:
            "סיגה וואט הוא תבשיל בקר אתיופי שמתבשל לאט, טיבס הוא בשר מוקפץ במחבת. מה ההבדל, מה חריף, מה זה סיגה פירפיר ומה מזמינים בבאלינג׳רה.",
          publishedAt: "2026-12-01",
          modifiedAt: "2026-12-28",
          relatedSlug: "ethiopian-coffee-buna",
          body: [
            {
              heading: "סיגה וואט: תבשיל הבקר האתיופי",
              paragraphs: [
                "סיגה פירושה בשר באמהרית, ולכן כשהמילה מופיעה בשם של מאכל אתיופי, כמו סיגה וואט, סיגה טיבס או סיגה פירפיר, מדובר במנה עם בשר. השם כבר מסגיר את המנה. לפי העיתון הקנייתי Eastleigh Voice, שמאיית את השם Sega Wat, פירוש השם באמהרית הוא פשוט תבשיל בשר, והוא מנה קבועה בבתים באתיופיה. בעוד שבדורו וואט, שעליו כתבנו פוסט נפרד, הבשר הוא עוף, בסיגה וואט הוא בקר.",
                "וואט הוא שם המשפחה של התבשילים האלה. SBS Food, אתר האוכל של השידור הציבורי האוסטרלי, מתאר את הוואט כמנה הלאומית של אתיופיה: תבשיל חריף שמכינים מבקר, עוף, כבש או עז. מה שמגדיר כל וואט הוא הבירברי, משחה אדומה וחריפה של עשבי תיבול ותבלינים, שלפי SBS יש בה תמיד פלפל אדום חריף (קאיין) וחילבה.",
                "בגרסה הביתית למתכון המסורתי שמביא Eastleigh Voice מתחילים מהבצל: מבשלים אותו בלי שומן עד שהוא מתרכך, מקבל מעט צבע ומשחרר את הנוזלים. אחר כך מוסיפים ניטר קיבה, חמאה מתובלת, ואחריה שום, ג׳ינג׳ר ובירברי. הבשר נכנס לסיר וסופג את התבלינים, ואז מוסיפים מים, מכסים ומבשלים על אש נמוכה 45 דקות עד שעה. ככל שהתבשיל מתבשל יותר זמן, כותב העיתון, הבשר נעשה רך וטעים יותר.",
                "באתיופיה סיגה וואט מלווה גם את הרגעים הגדולים. לפי Eastleigh Voice מכינים אותו למפגשים משפחתיים, לחגים כמו מסקל וטימקט, לחתונות ולאירועים קהילתיים, ומגישים אותו עם אינג׳רה. מדריך Rough Guides לאתיופיה מבחין בין שני סוגים כלליים של וואט (שם הוא נכתב wot): קיי וואט, התבשיל האדום והחריף עם בירברי, ואליצ׳ה וואט, הצהוב והעדין יותר, בלי בירברי.",
              ],
            },
            {
              heading: "טיבס: בשר מוקפץ במחבת",
              paragraphs: [
                "טיבס הוא מנה של אש גבוהה וזמן קצר. מגזין האוכל Food Republic מתאר טיבס כפרוסות קטנות או קוביות של בשר, בקר או כבש, שמוקפצות במהירות בחמאה עם בצל ושום. במדריך של Rough Guides מופיע סיגה טיבס, בשר מטוגן עם פלפלים, ברשימת המנות הפופולריות במדינה.",
                "העיתון The National מאבו דאבי, בכתבה על מנות לראש השנה האתיופי, מתאר טיבס שמגיע לשולחן רוחש בתוך כלי חרס: בשר מוקפץ עם פרוסות גסות של בצל ופלפלים. לפי הכתבה, את המנה הזו שומעים ומריחים עוד לפני שהיא מגיעה. כמות התבלינים והירקות משתנה מבית לבית וממסעדה למסעדה, אבל הבשר צריך להיות הכוכב.",
                "לטיבס יש גם תפקיד חברתי. לפי Food Republic, במסורת האתיופית זו מנה של חגיגה, שמגישים לכבוד אירוע מיוחד או אורח מיוחד.",
              ],
            },
            {
              heading: "תבשיל או מוקפץ: מה מבדיל בין סיגה וואט לטיבס",
              paragraphs: [
                "ההבדל הראשון הוא הזמן. בסיגה וואט הבשר מתבשל בסיר מכוסה, ברוטב של בצל ובירברי, עד שהוא מתרכך. בטיבס חתיכות בשר קטנות פוגשות מחבת חמה לזמן קצר, יחד עם בצל ופלפלים.",
                "גם ההגשה שונה. תבשיל כמו סיגה וואט נערם על האינג׳רה, כפי ש-SBS מתאר, כך שהלחם סופג את הרוטב. הטיבס, לפי The National, מגיע לשולחן כשהוא עוד רוחש בכלי החרס.",
                "וגם ההזדמנות שונה: לפי Eastleigh Voice סיגה וואט הוא תבשיל של התכנסות משפחתית ושל חג, ולפי Food Republic טיבס היא מנה שמגישים לכבוד אורח מיוחד. ומה עם החריפות אצלנו? את הסיגה וואט אפשר להזמין חריף או לא חריף, והטיבס מוקפץ עם פלפל חריף.",
              ],
            },
            {
              heading: "פירפיר: ארוחה מאינג׳רה קרועה",
              paragraphs: [
                "פירפיר, שנקרא גם פיטפיט, הוא אינג׳רה שנקרעה לחתיכות ומעורבבת עם רטבים או תבשילים, כך מתאר אותו Food Republic. לפי Rough Guides, אינג׳רה פירפיר, חתיכות אינג׳רה קרועות שספוגות בקיי וואט, היא ארוחת בוקר מקובלת באתיופיה.",
                "בתפריט של באלינג׳רה יש שלוש מנות פירפיר. פירפיר: חתיכות אינג׳רה מוקפצות עם בצל ובירברי, תיבול אתיופי חריף. סיגה פירפיר: חתיכות אינג׳רה עם חתיכות בשר ברוטב אדום, עם שלוש תוספות טבעוניות. ואינג׳רה פירפיר, שאצלנו היא סלט עם חתיכות קטנות של אינג׳רה.",
                "את שאר המנות, משירו ועד דורו וואט, ריכזנו במילון המנות האתיופיות כאן בבלוג.",
              ],
            },
            {
              heading: "סיגה וואט וטיבס בבאלינג׳רה",
              paragraphs: [
                "בתפריט שלנו הסיגה וואט הוא תבשיל בשר בקר עם בצל, שום ותיבול אתיופי, חריף או לא חריף, עם שתי תוספות טבעוניות. באותו חלק של התפריט נמצא הדורו וואט, תבשיל עוף עם ביצה, בצל, שום ותיבול חריף.",
                "הטיבס מגיע במנה ליחיד או במנה זוגית: קוביות בשר מוקפצות במחבת עם פלפל חריף ובצל, עם שתי תוספות צמחוניות וסלט קטן. מנות בשר מופיעות גם במגשים המשותפים, למשל בבאלינג׳רה זוגית בשרית, שבה בוחרים שני סוגי בשר.",
                "המנות שלנו בנויות סביב אינג׳רה טרייה מקמח טף, במטבח כשר בכרם התימנים: כשרות רבנות תל אביב (כשרות רגילה), מסעדה בשרית ללא מוצרי חלב במקום. ואחרי תבשיל חריף, כוס בונה, הקפה האתיופי, היא דרך טובה לסיים את הארוחה.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "Eastleigh Voice: איך מכינים סגה וואט, תבשיל הבקר האתיופי (2025)",
              url: "https://eastleighvoice.co.ke/food/244121/how-to-make-ethiopias-iconic-beef-stew-sega-wat-at-home",
            },
            {
              label: "SBS Food: About Ethiopian food (2021)",
              url: "https://www.sbs.com.au/food/article/about-ethiopian-food/r3yc1w9cf",
            },
            {
              label: "The National: Eight must-try dishes for Ethiopian New Year in the UAE (2022)",
              url: "https://www.thenationalnews.com/lifestyle/food/2022/09/08/eight-must-try-dishes-for-ethiopian-new-year-in-the-uae",
            },
            {
              label: "Rough Guides: אוכל ושתייה באתיופיה",
              url: "https://www.roughguides.com/destinations/africa/ethiopia/eating-and-drinking",
            },
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
          ],
        },
        {
          slug: "balinjera-tel-aviv-since-2015",
          title: "מסעדה אתיופית בתל אביב: הסיפור של באלינג׳רה מאז 2015",
          excerpt:
            "מהידיעה ב-2015 על ׳מסעדת שף אתיופית ראשונה׳ בתל אביב, דרך המשלוחים בימי הקורונה ועד הכתבות של השנים האחרונות: הסיפור של באלינג׳רה, כפי שסיפרה אותו העיתונות.",
          publishedAt: "2026-12-15",
          modifiedAt: "2026-12-15",
          relatedSlug: "fanta-balinjera-story",
          body: [
            {
              heading: "2015: הידיעה על מסעדת שף אתיופית",
              paragraphs: [
                "באוקטובר 2015 דיווח טיים אאוט תל אביב שמסעדת שף אתיופית ראשונה עומדת להיפתח בעיר, עוד לפני סוף השנה. לפי הכתבה, מאחורי המסעדה עמדו פאנטה, עורכת דין, והסטנדאפיסט שמואל ברו, שהכירו יותר מעשור קודם לכן על הסט של טלנובלה. פאנטה סיפרה שאכלה במסעדות אתיופיות בארץ ובעולם, ושחסרה לה מסעדה אתיופית מוקפדת, ברמה של מסעדת שף.",
                "כתבה של הארץ באנגלית, שפורסמה מחדש בבלוג Ethiopia Today, הוסיפה עוד פרטים. הסט היה של מה שתוכנן להיות אופרת הסבון הישראלית-אתיופית הראשונה. הסדרה לא יצאה לדרך, אבל שלושה מאנשיה נשארו חברים: פאנטה, שמואל ברו ודויד ברהני, אז שחקן שעוד חיפש את דרכו, שבעידוד שותפיו למד בהמשך בישול בבית הספר תדמור ועבד עם שפים מוכרים, ביניהם רפי כהן ממסעדת רפאל. לפי הכתבה, אחרי ארוחה ביתית אצל אמו של ברהני הם החליטו לפתוח מסעדה שתתבסס על הבישול שלה.",
                "גם הכיוון הוגדר כבר אז. לפי הארץ, המטרה הייתה לקרב גם את מי שאוכל אתיופי נראה לו זר או חריף מדי: בניגוד לרוב המסעדות האתיופיות, תוכננו מנות ראשונות וקינוחים, ואת רמת החריפות אפשר היה לכוון בכל מנה.",
              ],
            },
            {
              heading: "״בא לי אינג׳רה״: מאיפה הגיע השם",
              paragraphs: [
                "לשם באלינג׳רה יש שתי שכבות. לפי הארץ, באמהרית זו המילה שמתארת חברים לאכילה, ובעברית היא נשמעת כמו ״בא לי אינג׳רה״ - משחק מילים על הלחם השטוח מקמח טף שעומד במרכז כל ארוחה אתיופית.",
                "טיים אאוט קשר ב-2015 את השם למנהג האתיופי לאכול יחד ולהאכיל זה את זה, ״חברותא״ בלשון הכתבה. הסועדים, נכתב שם, יושבים על כיסאות רגילים, אבל מתבקשים להשתמש בכמה שפחות סכו״ם. זה הרעיון שעליו כתבנו במאמר על איך אוכלים ביחד בבאלינג׳רה: מגש אחד במרכז השולחן, וכולם סביבו.",
              ],
            },
            {
              heading: "הפינה של מל״ן והכובשים בכרם התימנים",
              paragraphs: [
                "המקום שנבחר היה כרם התימנים. לפי טיים אאוט, המסעדה תוכננה בשולי השכונה, בפינת הרחובות מל״ן והכובשים, עם חלונות זכוכית לרחוב שימשכו את העוברים והשבים. לפי הארץ, השכונה נבחרה בזכות המסעדות האתניות הרבות שבה.",
                "בנובמבר 2015 כבר דיווח mako שהמסעדה פתוחה בהרצה ושהפתיחה הרשמית מתוכננת לסוף החודש. העיצוב, לפי הכתבה, פשוט ומסורתי, ברוח האופי הלא מתיימר של השכונה, והאוכל מבוסס על המתכונים של אמו של השף, דויד ברהני, עם נגיעות מודרניות.",
                "עשר שנים אחר כך הכתובת לא השתנתה: גם ברשימה של טיים אאוט מ-2021 וגם בכתבה של Ynet מ-2025, באלינג׳רה נמצאת ברחוב מל״ן 4. מי שרוצה להכיר את השכונה עצמה, את הסמטאות ואת הקרבה לשוק הכרמל, ימצא את הפרטים במדריך שלנו לכרם התימנים.",
              ],
            },
            {
              heading: "2020: משלוחים בימי הקורונה",
              paragraphs: [
                "באפריל 2020, בימי הקורונה, סיפר ידיעות אחרונות על שירות משלוחים מיוחד שהשיקה באלינג׳רה לתל אביב, לרמת גן ולגבעתיים. בתפריט המשלוחים, לפי הכתבה, היו מנות ראשונות, מנות צמחוניות וטבעוניות ומנות בשר, ורבות מהן הוגשו על אינג׳רה מקמח טף.",
                "בין המנות שהכתבה הבליטה: מגש טבעוני זוגי עם שבע תוספות של קטניות וירקות מבושלים, סיגה פירפיר - חתיכות אינג׳רה עם בשר ברוטב אדום ושלוש תוספות - וחציל בטחינה אתיופית אורגנית עם סלסה אתיופית. היום אפשר להזמין משלוח דרך Wolt.",
              ],
            },
            {
              heading: "מטיים אאוט ועד Ynet: באלינג׳רה בכתבות של השנים האחרונות",
              paragraphs: [
                "בנובמבר 2021, ביום חג הסיגד, פרסם טיים אאוט תל אביב רשימה של חמש מסעדות אתיופיות בעיר שכדאי לבקר בהן, ובאלינג׳רה פתחה אותה. הכתבה תיארה מטבח אתיופי מסורתי ואינג׳רה שמוכנה בדרך הקלאסית, מטף מותסס שנותן לה טעם חמצמץ, עם תוספות של עדשים, סלט חיטה וקטניות. על החג עצמו כתבנו במאמר על חג הסיגד.",
                "באוקטובר 2025 פתחה באלינג׳רה כתבה של Ynet על חמש מסעדות אתיופיות שמנהלות נשים, מאשקלון ועד נתניה. לפי הכתבה, פאנטה פתחה את המסעדה לפני כעשור, והמנה הפופולרית ביותר היא המגש הטבעוני הזוגי - אותו מגש שכבר הופיע ב-2020 בכתבה של ידיעות אחרונות על המשלוחים.",
                "עשר שנים אחרי הידיעה הראשונה, הרבה נשאר כמו שהיה: אותה פינה בכרם התימנים, אותו שם שמזמין לאכול ביחד, ואינג׳רה טרייה במרכז השולחן עם תבשילים סביבה. כשרות: רבנות תל אביב, כשרות רגילה, מסעדה בשרית ללא מוצרי חלב.",
              ],
            },
          ],
          relatedLink: { label: "הכירו את הסיפור שלנו", path: "/about" },
          sources: [
            {
              label: "טיים אאוט תל אביב: מחאו טף - מסעדת שף אתיופית ראשונה תיפתח בתל אביב (2015)",
              url: "https://timeout.co.il/מחאו-טף-מסעדת-שף-אתיופית-ראשונה-תיפתח-ב/",
            },
            {
              label: "הארץ (דרך Ethiopia Today): From the Soap Opera Set to Tel Aviv's First Ethiopian Chef Restaurant (2015)",
              url: "https://ethiopian-today.blogspot.com/2015/11/from-soap-opera-set-to-tel-avivs-first.html",
            },
            {
              label: "mako: באלינג׳רה - מסעדה אתיופית חדשה בכרם התימנים בתל אביב (2015)",
              url: "https://www.mako.co.il/food-restaurants/restaurant-news/Article-0df08e2a407e051006.htm",
            },
            {
              label: "ידיעות אחרונות: מסעדת באלינג׳רה, תל אביב - מטעמי המטבח האתיופי האותנטי (2020)",
              url: "https://www.yediot.co.il/articles/0,7340,L-5720002,00.html",
            },
            {
              label: "טיים אאוט תל אביב: לכבוד הסיגד - 5 מסעדות אתיופיות שחובה לבקר בהן בעיר (2021)",
              url: "https://timeout.co.il/%D7%9E%D7%A1%D7%A2%D7%93%D7%95%D7%AA-%D7%90%D7%AA%D7%99%D7%95%D7%A4%D7%99%D7%95%D7%AA-%D7%A8%D7%A9%D7%99%D7%9E%D7%94/",
            },
            {
              label: "Ynet: לא חריף כמו שחשבתם - מסעדות אתיופיות (2025)",
              url: "https://www.ynet.co.il/food/article/yokra14511013",
            },
          ],
        },
        {
          slug: "fanta-balinjera-story",
          title: "פאנטה: מעריכת דין למסעדת שף אתיופית בתל אביב",
          excerpt:
            "איך עורכת דין הפכה את המתכונים של אמה למסעדה אתיופית בכרם התימנים: הסיפור של פאנטה כפי שסופר בעיתונות, מהשורשים ועד השולחן המשותף.",
          publishedAt: "2026-12-15",
          modifiedAt: "2026-12-15",
          relatedSlug: "sigd-ethiopian-jewish-holiday",
          body: [
            {
              heading: "מעריכת דין למסעדנית",
              paragraphs: [
                "בעמוד האודות סיפרנו בקצרה איך פאנטה, ילידת אתיופיה, עזבה את עריכת הדין וחזרה אל המטבח שבו גדלה. מאז שבאלינג׳רה נפתחה ב-2015, גם העיתונות סיפרה את הסיפור הזה, כל כלי תקשורת מזווית אחרת, ומהכתבות האלה אפשר להשלים את התמונה.",
                "ב-2018 תיאר אותה מגזין האוכל TASTE כעורכת דין שהפכה למסעדנית. שבע שנים אחר כך כתבה אדינה זוסמן ב-Hadassah Magazine שפאנטה עבדה בעבר כעורכת דין, ושלפני כעשור עברה לעולם האוכל כי רצתה לתרום לקידום התרבות האתיופית.",
                "ב-Ynetnews, אתר החדשות באנגלית של Ynet, בכתבה של אמיר קמינר מ-2025 על חמש מסעדניות ישראליות-אתיופיות, פאנטה מספרת שההורים שלה לא הבינו את הצעד. מבחינתם היא ויתרה על תואר, על חליפה ועל כל מה שנחשב סימן להצלחה. היא מצדה חיפשה, אחרי שנים של התמקדות בקריירה, משהו שיש בו משמעות.",
              ],
            },
            {
              heading: "המתכונים של אמא",
              paragraphs: [
                "פאנטה עלתה לישראל בגיל שמונה, במבצע משה. לפי הכתבה ב-Ynetnews, כבת לעולים חדשים היא רצתה קודם כול להיות ישראלית, והרגישה מנותקת מהמקום שממנו באה. רק מאוחר יותר התחילה לשאול את אמה שאלות, ודרך השאלות האלה חזרה אל השורשים.",
                "המטבח של האם הוא נקודת המוצא של באלינג׳רה. ב-Time Out Israel סיפרה פאנטה שהמתכונים של אמה הם הבסיס לתפריט, ושלכל מנה היא מוסיפה תערובת תבלינים משלה. ב-Ynetnews היא נזכרת שבמטבח של אמה הכול היה חריף עד הזעה, ומספרת שחלק מהמנות מוכנות עדיין בדיוק כמו שאמה לימדה אותה.",
                "בראיון ל-Ynet במסגרת הכנס \"עולים מכל הלב\" היא תיארה את זה כחלום: לחזור לאחור, כישראלית, ולחיות את הבית כמו שחיו בו פעם. מי שרוצה להכיר את הרקע הרחב יותר ימצא אותו במאמר על המטבח של ביתא ישראל.",
              ],
            },
            {
              heading: "לאכול ביחד ולשמור על הסיפור",
              paragraphs: [
                "בשביל פאנטה, אוכל הוא דרך לספר היסטוריה. באותו ראיון ב-Ynet היא אמרה שאוכל הוא אחת הדרכים הטובות לחשוף תרבות ולהנציח אותה, ושמנה עם סיפור מחזירה את הסועד לזיכרון ישן. ובמשפט שמסכם את הגישה שלה: \"אוכל מפתח סובלנות, אוכל מאחה\".",
                "את הרעיון הזה היא מביאה גם לשולחן. לפי Ynetnews, באירועים שהיא מארחת היא מדברת על אכילה משותפת ועל שמירה על המסורת, וקוראת לסובלנות ולסבלנות כדרך לפרק דעות קדומות על המטבח ועל התרבות האתיופית.",
                "ב-Hadassah Magazine היא הרחיבה עוד יותר: המסעדה, לדבריה, היא יותר מאוכל. היא קשורה לאלפי שנים של געגועים לארץ ישראל, ולרצון לשמור את הסיפור הזה לדורות הבאים. המגש המשותף הוא חלק מאותו סיפור, ועל המשמעות של מגש אחד במרכז השולחן כתבנו במאמר על אכילה משותפת בבאלינג׳רה.",
              ],
            },
            {
              heading: "מטבח בריא מהיסוד",
              paragraphs: [
                "הרעיון שהמטבח האתיופי הוא מטבח בריא חוזר כמעט בכל כתבה. ב-TASTE אמרה פאנטה שהמטבחים האתיופיים מגישים אוכל טוב ובריא, ולפי הכתבה, היא קשרה את העלייה במספר המסעדות האתיופיות בתל אביב גם להתעניינות הגוברת באכילה צמחונית.",
                "בראיון ל-Ynet היא הסבירה שהמטבח הזה בריא כבר ביסודו. הוא בנוי בעיקר מקטניות ומירקות שורש, והצבעוניות שלו מגיעה מהתבלינים: כורכום, ג׳ינג׳ר, הל וציפורן, תבלינים שלדבריה משלימים זה את זה.",
                "בכתבה ב-Ynetnews מ-2025 היא תיארה אותו כמטבח עשיר, בלי סוכר ובלי מרכיבים מעובדים, שנשען על קטניות, ירקות שורש ובשר. הבסיס של כל ארוחה הוא האינג׳רה מקמח טף, ועליה כתבנו בהרחבה במאמר על האינג׳רה.",
              ],
            },
            {
              heading: "שולחן לכל מי שמגיע",
              paragraphs: [
                "המיקום לא נבחר במקרה. ב-TASTE סיפרה פאנטה שהפתיחה בכרם התימנים, שכונה שמגיעים אליה אנשים מכל העולם, הייתה החלטה מכוונת: היא רצתה שיכירו את הקהילה ואת התרבות שלה. לפי הכתבה, כבר ב-2018 רוב הלקוחות הקבועים לא היו אתיופים. כדי לפגוש את הטעם הישראלי נוספו לתפריט מנות ראשונות וקינוחים, שאינם חלק מארוחה אתיופית מסורתית, ויחד עם השף דויד ברהני היא הנמיכה את רמת החריפות.",
                "ב-Ynetnews היא מספרת שפתחה את המקום כדי להכיר לישראלים ולתיירים לא רק אוכל אתיופי, אלא תרבות יפה שהולכת ונעלמת. המיתוס הגדול, לדבריה, הוא שהאוכל האתיופי כולו חמוץ, רושם שנוצר אצל מי שטועם אינג׳רה לבדה. לכן היא לא נותנת לסועדים לאכול אינג׳רה בלי התבשילים. והמנה הפופולרית ביותר, לפי הכתבה, היא המגש הטבעוני לזוג, שאוהבים גם מי שאינם טבעונים.",
                "ב-Hadassah Magazine תיארה זוסמן מגש טעימות צמחוני שהוגש לה על עיגול גדול של אינג׳רה, וציינה שהכול מוכן טרי מדי יום. זה הלב של באלינג׳רה: מגש אחד, אינג׳רה טרייה ושולחן פתוח בכרם התימנים, ליד שוק הכרמל.",
              ],
            },
          ],
          relatedLink: { label: "עוד על באלינג׳רה", path: "/about" },
          sources: [
            {
              label: "TASTE: Bless the Dabo (2018)",
              url: "https://tastecooking.com/bless-the-dabo/",
            },
            {
              label: "Hadassah Magazine: Israel's Ethiopian Culinary Luminaries (2025)",
              url: "https://www.hadassahmagazine.org/2025/02/20/israels-ethiopian-culinary-luminaries/",
            },
            {
              label: "Ynet: עלייה בשלל טעמים - געגועים, אוכל ותרבות אוכל",
              url: "https://www.ynet.co.il/food/foodnews/article/sy11ebcwsk",
            },
            {
              label: "Ynetnews: The Ethiopian-Israeli restaurants that surprised us (2025)",
              url: "https://www.ynetnews.com/food/article/hkyzloj1bg",
            },
            {
              label: "Time Out Israel: An insider guide to Israel's under-the-radar ethnic eateries (2018)",
              url: "https://www.timeout.com/israel/restaurants/an-insider-guide-to-israels-under-the-radar-ethnic-eateries",
            },
          ],
        },
        {
          slug: "abayudaya-menu-hidden-communities",
          title: "יהודי אוגנדה במטבח: תפריט האבאיודאיה של באלינג׳רה",
          excerpt:
            "האבאיודאיה הם הקהילה היהודית של מזרח אוגנדה. מה הגשנו בשבוע הקהילות הנסתרות של מוזיאון אנו ביולי 2026, ומה מחבר את המטבח שלהם למטבח של ביתא ישראל.",
          publishedAt: "2026-12-15",
          modifiedAt: "2026-12-15",
          relatedSlug: "doro-wat-ethiopian-chicken-stew",
          body: [
            {
              heading: "מי הם האבאיודאיה, יהודי אוגנדה",
              paragraphs: [
                "אבאיודאיה הוא השם של הקהילה היהודית במזרח אוגנדה, באזור העיר מבאלה. לפי מוזיאון היהודים של לונדון, שהציג תערוכת צילומים על הקהילה, היא נוסדה בסביבות 1917 בידי סמיי קקונגולו, מנהיג צבאי שסייע לבריטים להשתלט על אוגנדה, התאכזב מהם, התמסר לתנ״ך ופנה ליהדות. מ-1919 הוא הגדיר את עצמו כיהודי, וב-1922 כתב ספר שקבע כללים לחיי הקהילה. כשמת, ב-1928, מנתה הקהילה כאלפיים איש.",
                "אחריו באו שנים קשות. לפי המוזיאון בלונדון, אחרי שאידי אמין עלה לשלטון ב-1971 נאסרה היהדות באוגנדה ובתי כנסת נהרסו. במשך שמונה שנים ציינו בני הקהילה את החגים בסתר, בין השיחים ובמערות, וגם מרכז כ״ץ ללימודי יהדות באוניברסיטת פנסילבניה מזכיר את בית הכנסת במערה מאותן שנים. אחרי נפילת אמין, ב-1979, נבנה בית כנסת חדש בנמוטומבה.",
                "כמה הם היום? כל מקור נותן מספר אחר. המוזיאון בלונדון כתב ב-2019 על כאלף איש בשישה כפרים סביב מבאלה, JNS מעריך שבמזרח אוגנדה חיים 2,000 עד 3,000 יהודים, ומרכז כ״ץ מדבר על יותר מ-7,000 חברים. בישראל, לפי JNS, משרד הפנים מגדיר אותם בדרך כלל כקהילה יהודית מתהווה.",
              ],
            },
            {
              heading: "שבוע הקהילות הנסתרות במוזיאון אנו",
              paragraphs: [
                "ביולי 2026 ערך אנו - מוזיאון העם היהודי בתל אביב, דרך FOODISH, הזרוע הקולינרית שלו, את שבוע הקהילות הנסתרות. לפי Time Out תל אביב, בין 26 ל-31 ביולי הגישו מסעדות ארוחות טעימה מהמטבחים של קהילות יהודיות קטנות ולא מוכרות, והשבוע הסתיים בפאנל במוזיאון עם בני הקהילות, חוקרים ואנשי קולינריה.",
                "הרעיון צמח מסדרת הרצאות של המוזיאון על קהילות שנשארו מתחת לרדאר ההיסטורי. לי גיל, מנהלת FOODISH ישראל, תיארה ב-JNS את השבוע כחלק השני של אותה סדרה. לפי The Jewish Star, הצוות אסף גם מתכונים מדויקים וגם מתכונים שנשמרו בעיקר בזיכרון של בני הקהילות, ובמיוחד מאכלי שבת. ולפי Time Out, כל קהילה שובצה במסעדה מאותו ז׳אנר, ובמידת האפשר מאותו אזור בעולם.",
                "ברשימה היו בני מנשה מגבול הודו ומיאנמר, יהודי קאיפנג מסין, הסובוטניקים מרוסיה, יהודי סן ניקנדרו מאיטליה, בני משה מפרו והאמזונוס מברזיל. את האבאיודאיה מאוגנדה הגישה באלינג׳רה, שתוארה ב-Time Out כמסעדה אתיופית.",
              ],
            },
            {
              heading: "מה הגשנו: התפריט האבאיודאי",
              paragraphs: [
                "לפי JNS, המטבח של האבאיודאיה צמחוני ונשען על ירקות שורש. פאנטה, שהקימה את באלינג׳רה, בנתה ממנו תפריט מיוחד לשבוע: שלוש מנות שבהן המטבח האתיופי שלה פוגש את המסורת של יהודי אוגנדה.",
                "שירו אבאיודאיה: השירו של הבית, תבשיל הקטניות הטחונות שלנו, לצד תבשיל של עגבניות, גזר, פלפל ירוק וג׳ינג׳ר בסגנון אבאיודאיה. קערת קציר אפריקאית, המנה ש-Time Out בחרה להזכיר: אורז, שעועית, דינץ׳ אליצ׳ה (אליצ׳ה הוא התבשיל הצהוב והעדין, בלי בירברי), גומן וסלט עגבניות קצוץ. ולבסוף, פנקייקים קטנים מטף עם חרוסת אבאיודאית מבננות, תפוחים, בוטנים קלויים, יין ותבלינים.",
                "לפי The Jewish Star, חלק מחומרי הגלם לא היו מוכרים לפאנטה, ולכן היא הלכה לשווקים אפריקאיים ושוחחה עם אנשים מאוגנדה. את המנות שיצאו מזה היא תיארה שם כ״דיאלוג בין העולם הקולינרי החדש הזה לבין העולם שלי״.",
              ],
            },
            {
              heading: "מביתא ישראל לאבאיודאיה",
              paragraphs: [
                "פאנטה גדלה על המטבח של ביתא ישראל, יהודי אתיופיה. כשקראה על המטבח של האבאיודאיה, סיפרה ל-JNS, היא הרגישה ״ממש בבית״. לפי The Jewish Star, מה שהזכיר לה את המורשת שלה הוא הפשטות של המטבח הזה והקשר שלו לאדמה.",
                "ההיסטוריה של שתי הקהילות שונה מאוד. ביתא ישראל חיה באתיופיה דורות רבים, בהנהגת הקסים, עם תורה משלה, האורית, וחג משלה, הסיגד, שעליו כתבנו במאמר על חג הסיגד. האבאיודאיה נוסדה לפני כמאה שנה בלבד, מתוך התמסרות של מייסדה לתנ״ך. ובכל זאת אלה שתי קהילות יהודיות באפריקה, ובשתיהן האוכל נשען על מה שגדל סביב: ירקות השורש של אוגנדה, הטף של אתיופיה.",
                "גם בצלחת יש קו משותף. המטבח של האבאיודאיה, כאמור, צמחוני. ובמטבח של ביתא ישראל, כפי שכתבנו במאמר על האוכל של יהודי אתיופיה, בשר לא היה מאכל של יום-יום אלא שמור לחג. בשני המטבחים, הארוחה הרגילה לא נבנתה סביב הבשר.",
              ],
            },
            {
              heading: "ומה יש בבאלינג׳רה בשאר השנה",
              paragraphs: [
                "התפריט האבאיודאי הוכן במיוחד לשבוע הקהילות הנסתרות, אבל היסודות שלו מוכרים מהתפריט הקבוע: באלינג׳רה שירו, אינג׳רה עם שירו ופלפל חריף טרי, ומגשים טבעוניים עם תוספות של קטניות וירקות מבושלים, הכול על אינג׳רה טרייה מקמח טף. על הצד הטבעוני של התפריט כתבנו בהרחבה במאמר על אוכל אתיופי טבעוני ליד שוק הכרמל.",
                "באלינג׳רה נמצאת בכרם התימנים, ליד שוק הכרמל. הכשרות: רבנות תל אביב, כשרות רגילה, מסעדה בשרית ללא מוצרי חלב. ובשבוע אחד בקיץ 2026, זה היה גם המקום שבו המטבח של ביתא ישראל פגש את המטבח של יהודי אוגנדה.",
              ],
            },
          ],
          relatedLink: { label: "לתפריט המלא", path: "/menu" },
          sources: [
            {
              label: "JNS: Hidden communities share their Jewish heritage through food (2026)",
              url: "https://www.jns.org/feature/hidden-communities-share-their-jewish-heritage-through-food",
            },
            {
              label: "The Jewish Star: Hidden communities share heritage through food (2026)",
              url: "https://www.thejewishstar.com/stories/hidden-communities-share-heritage-through-food,26642",
            },
            {
              label: "Time Out תל אביב: שבוע קהילות נסתרות - מאכלי עדות שאין סיכוי שטעמתם (2026)",
              url: "https://timeout.co.il/%D7%A9%D7%91%D7%95%D7%A2-%D7%A7%D7%94%D7%99%D7%9C%D7%95%D7%AA-%D7%A0%D7%A1%D7%AA%D7%A8%D7%95%D7%AA/",
            },
            {
              label: "מוזיאון היהודים של לונדון: The Abayudaya - The Jews of Uganda (2019)",
              url: "https://jewishmuseum.org.uk/?p=7702",
            },
            {
              label: "מרכז כ״ץ ללימודי יהדות, אוניברסיטת פנסילבניה: The Abayudaya Jewish Communities of Uganda (2025)",
              url: "https://katz.sas.upenn.edu/node/7772",
            },
          ],
        },
      ],
    },
    accessibilityPage: {
      eyebrow: "הצהרת נגישות",
      title: "הצהרת נגישות",
      body: "באלינג׳רה ו-Sitekept מאמינים כי האינטרנט צריך להיות זמין ונגיש לכל אדם, ללא קשר לנסיבות וליכולת.",
      actionLabel: "קראו את ההצהרה",
      wcagHref: "https://www.isoc.org.il/files/w3c-wai/guidelines.html",
      wcagLabel: "המלצות להנגשת תכני אתרי אינטרנט WCAG 2.0",
      intro: [
        "אנו מאמינים כי האינטרנט צריך להיות זמין ונגיש לכל אדם, ללא קשר לנסיבות וליכולת. כדי לממש זאת, אנו שואפים לדבוק ככל האפשר בהנחיות הנגישות לתוכן ברשת ברמת AA. עמידה בהנחיות אלו מסייעת לנו להבטיח כי האתר נגיש לקהל רחב, כולל אנשים עיוורים, אנשים עם לקויות מוטוריות, ליקויי ראייה, אפילפסיה, עיוורון צבעים, מוגבלות קוגניטיבית ועוד.",
        "האתר של מסעדת באלינג׳רה פותח ומתוחזק על ידי Sitekept מתוך כוונה להיות מותאם לכל משתמש בהתאם לדרישות תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג 2013, ובהתאם להמלצות להנגשת תכני אתרי אינטרנט.",
      ],
      sections: [
        {
          title: "התאמות שבוצעו באתר",
          paragraphs: [
            "האתר כתוב בצורה סמנטית, עם תגיות HTML מקובלות והיררכיית תוכן ברורה. בנוסף, מוטמעות באתר תכונות ARIA במקומות שבהם הן נדרשות, כדי לסייע למשתמשים הנעזרים בקורא מסך לקרוא, להבין ולהשתמש בפונקציות האתר.",
          ],
          list: [
            "תמונות משמעותיות כוללות תגיות ALT המספקות מידע בהיר ופשוט על תוכן התמונה, ואלמנטים דקורטיביים מוסתרים מקוראי מסך כאשר הדבר מתאים.",
            "אנו שואפים להתאמה לקוראי מסך פופולריים, כולל JAWS ו-NVDA.",
            "האתר מותאם לניווט במקלדת, כולל מעבר בין קישורים ופקדים באמצעות Tab ו-Shift + Tab, והפעלת קישורים וכפתורים באמצעות Enter או מקש הרווח לפי סוג הרכיב.",
            "סימן הפוקוס בעת שימוש במקלדת ברור ובולט.",
            "קישורים מובחנים באמצעות צבע, משקל טקסט או קו תחתי במקומות שבהם הדבר נדרש.",
            "ניגודיות הטקסטים באתר נבחרה כדי להקל על הקריאה עבור משתמשים עם ליקויי ראייה.",
            "באתר לא מופעל שמע אוטומטי.",
            "כאשר יש באתר קטעי וידאו לצפייה, אנו שואפים לצרף להם גם הסברים טקסטואליים עבור כבדי שמיעה.",
          ],
        },
        {
          title: "תאימות דפדפן ותמיכה טכנולוגית",
          paragraphs: [
            "אנו שואפים לתמוך במערך רחב של דפדפנים וטכנולוגיות מסייעות ככל האפשר, כדי שמשתמשי האתר יוכלו לבחור בכלים המתאימים ביותר עבורם עם כמה שפחות מגבלות.",
            "האתר נועד לעבוד בדפדפנים נפוצים, כולל Google Chrome, Mozilla Firefox, Apple Safari, Opera ו-Microsoft Edge, וכן עם קוראי מסך נפוצים כגון JAWS ו-NVDA במערכות Windows ו-Mac.",
          ],
        },
        {
          title: "נגישות המבנה",
          paragraphs: ["אין קבלת קהל במשרדי Sitekept."],
        },
        {
          title: "הערות, פניות ומשוב",
          paragraphs: [
            "למרות המאמצים הרבים בהם נקטנו כדי לאפשר לכל אחד להשתמש באתר בנוחות, עדיין עשויים להיות דפים או קטעים שאינם נגישים במלואם, שנמצאים בתהליך הנגשה או שחסר עבורם פתרון טכנולוגי הולם.",
            "אם מצאת תקלה, אם אתה מתקשה להשתמש בהיבט כלשהו באתר או אם יש לך רעיונות לשיפור, נשמח לשמוע ממך.",
          ],
        },
      ],
      contactLabel: "לפנייה בנושא נגישות:",
      emailLabel: "דוא״ל",
      phoneLabel: "טלפון",
      updated: "תאריך עדכון אחרון: 17/06/2026",
    },
  },
  en: {
    navLabel: "Main navigation",
    menuLabel: "Open menu",
    orderLabel: "Order",
    contactLabel: "Contact us",
    menuCta: "Menu",
    moreInfo: "More info",
    orderWolt: "Order with Wolt",
    readyTitle: ["Ready to eat?", "Reserve your table now"],
    madeBy: "Made By Sitekept",
    footerTagline: "Balinjera Restaurant,\ntraditional Ethiopian cuisine",
    footerColumns: [
      {
        title: "Address",
        lines: ["Malan 4 / HaKovshim 39", "Tel Aviv"],
      },
      {
        title: "Stay in touch",
        lines: [
          { label: BALINJERA_PHONE_DISPLAY, href: BALINJERA_PHONE_HREF },
          { label: BALINJERA_EMAIL, href: `mailto:${BALINJERA_EMAIL}` },
          { label: "Accessibility", href: BALINJERA_ACCESSIBILITY_HREF },
        ],
      },
      {
        id: "hours",
        title: "Opening hours",
        lines: [
          "Sunday-Thursday",
          formatOpeningHours(BALINJERA_OPENING_HOURS.sundayToThursday),
          "Friday",
          formatOpeningHours(BALINJERA_OPENING_HOURS.friday),
        ],
      },
    ],
    specialHours: {
      title: "Holiday hours",
      closed: "Closed",
      names: {
        roshHashanaEve: "Rosh Hashana eve",
        roshHashana: "Rosh Hashana",
        yomKippurEve: "Yom Kippur eve",
        yomKippur: "Yom Kippur",
        sukkotEve: "Sukkot eve",
        sukkot: "Sukkot, Chol HaMoed",
        hoshanaRabba: "Hoshana Rabba",
        simchatTorah: "Simchat Torah",
        pesachEve: "Passover eve",
        pesach: "Passover",
        shavuotEve: "Shavuot eve",
        shavuot: "Shavuot",
      },
    },
    follow: "Follow us",
    quick: {
      accessibility: "Accessibility options",
      actions: "Quick actions",
      wolt: "Order on Wolt",
      whatsapp: "WhatsApp",
    },
    nav: [
      { key: "home", label: "Home", href: "/" },
      { key: "about", label: "About", href: "/about" },
      { key: "menu", label: "Menu", href: "/menu" },
      { key: "events", label: "Events", href: "/events" },
      { key: "blog", label: "Blog", href: "/blog" },
      { key: "order", label: "Order", href: BALINJERA_ORDER_HREF },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "Is Balinjera kosher?",
        answer:
          "Yes. Balinjera holds a kosher certificate from the Rabanut Tel Aviv (Regila standard) and operates as a meat restaurant with no dairy products on the premises.",
      },
      {
        question: "Is the injera gluten-free?",
        answer:
          "Yes. Our injera is made fresh from teff flour and is naturally gluten-free.",
      },
      {
        question: "Do you have vegan options?",
        answer:
          "Yes. Our menu includes a range of vegan stews and side dishes alongside the meat dishes.",
      },
      {
        question: "How can I reserve a table or order delivery?",
        answer:
          "You can reserve a table by phone, or order delivery through Wolt.",
      },
    ],
    seo: {
      pages: {
        home: {
          title: "Balinjera — Kosher Ethiopian Restaurant in Tel Aviv",
          description:
            "Kosher Ethiopian restaurant by Carmel Market (Rabanut Tel Aviv): teff injera, tibs, doro wat and vegan platters. Dine in, order on Wolt or book an event.",
        },
        about: {
          title: "About Balinjera — Fanta's Ethiopian-Jewish Kitchen",
          description:
            "Born in Ethiopia and a lawyer for years, Fanta returned to her mother's recipes and opened Balinjera, a kosher Ethiopian-Jewish kitchen by Carmel Market.",
        },
        menu: {
          title: "Balinjera Menu — Tibs, Doro Wat & Vegan Injera Platters",
          description:
            "Full menu with prices: vegan and meat injera platters, tibs, doro wat, siga wat, firfir and shiro. Kosher, Kerem HaTeimanim, Tel Aviv. Delivery via Wolt.",
        },
        events: {
          title: "Ethiopian Catering & Group Events in Tel Aviv | Balinjera",
          description:
            "Birthdays, team dinners and family meals around shared injera platters, meat or vegan. At our kosher restaurant by Carmel Market or catered to your event.",
        },
        blog: {
          title: "Balinjera Blog — Injera, Ethiopian Dishes & Kosher Dining",
          description:
            "Short guides to Ethiopian food: what injera is and how to eat it, doro wat and tibs, buna coffee, gluten and kosher questions. From Balinjera, Tel Aviv.",
        },
        accessibility: {
          title: "Accessibility Statement | Balinjera Restaurant",
          description:
            "Balinjera's accessibility statement, including website accessibility adjustments, contact details, and accessibility inquiry information.",
        },
      },
      blogArticleTitleSuffix: " | Balinjera",
    },
    hero: {
      eyebrow: "Kosher Ethiopian bistro in Kerem HaTeimanim",
      title: "Balinjera Restaurant,\ntraditional\nEthiopian cuisine",
      body: "We offer a true Ethiopian experience. You will find familiar Ethiopian dishes such as injera alongside dishes you may not have met before. Balinjera's menu is based on fresh, healthy and natural ingredients with unique Ethiopian seasoning that also suits the Israeli palate.",
    },
    intro: {
      title: "A kosher Ethiopian restaurant in Kerem HaTeimanim",
      body: "It is hard to explain in words what we offer at Balinjera, but the name already gives a clue: we prepare traditional Ethiopian food that is healthy, tasty and full of color. A few years ago we decided to lift the pots and share the tastes and aromas of a long Ethiopian-Jewish tradition. And if it is Ethiopian, nothing beats fresh injera that we make every day from teff flour, naturally gluten free.",
    },
    featureCards: [
      {
        title: "Events",
        description:
          "Come taste and experience something different, warm and memorable. After the first visit, you will know your way back.",
        href: "/events",
        media: "event",
      },
      {
        title: "Restaurant",
        description:
          "A light, young bistro on the edge of Carmel Market and a warm home for Ethiopian cuisine.",
        href: "/about",
        media: "restaurant",
      },
      {
        title: "Ethiopian products",
        description:
          "We prepare traditional Ethiopian food that is healthy, tasty and especially full of color.",
        media: "products",
      },
    ],
    featureSeo: {
      eyebrow: "Kosher Ethiopian restaurant in Tel Aviv",
      title: "Fresh injera and traditional Ethiopian food in Kerem HaTeimanim",
      body: [
        "Balinjera is a kosher Ethiopian restaurant in Kerem HaTeimanim, next to Carmel Market in Tel Aviv. The kitchen serves fresh injera made from teff flour, slow-seasoned stews, meat and vegan dishes, and a warm table built for sharing.",
        "For anyone looking for kosher Ethiopian food in Tel Aviv, Balinjera brings Ethiopian-Jewish tradition into a young local bistro: colorful plates, natural ingredients, gluten-free injera and hosting for lunch, dinner, Wolt orders and small events.",
      ],
    },
    name: {
      title: "Craving injera",
      body: "The restaurant name is a play on the word injera, Ethiopia's national bread, and the Amharic word Balinjera, meaning to eat together. Traditionally, Ethiopian food is shared around the same table.",
    },
    reviews: {
      eyebrow: "What guests say",
      title: "Guest reviews",
      ratingLabel: "Average rating",
      countLabel: "reviews",
      allLabel: "All reviews on ",
      previous: "Previous review",
      next: "Next review",
      pause: "Pause scrolling",
      play: "Play scrolling",
      carouselLabel: "Guest reviews",
      starsLabel: "out of 5 stars",
      businessName: "Balinjera",
      write: "Write a review",
      writeLabel: "Write a review of Balinjera on Google (opens in a new tab)",
    },
    aboutPage: {
      eyebrow: "About Balinjera",
      title: "A small home for traditional Ethiopian cuisine in Tel Aviv",
      body: "Balinjera was born from the wish to open a true Ethiopian table: fresh injera, seasoned stews, vegetables, legumes, meat and flavors rooted in family tradition. The restaurant sits by Carmel Market and Kerem HaTeimanim, connecting homemade food, hospitality and a colorful experience with its own identity.",
      highlights: [
        "Fresh gluten-free injera made from teff flour",
        "Meat and vegan dishes from Ethiopian tradition",
        "A shared family-style meal around one table",
      ],
      storyTitle: "Fanta's story",
      story:
        "Fanta, who was born in Ethiopia and immigrated to Israel, spent years working as a lawyer. Health problems linked to a Western diet led her back to the kitchen she grew up in - and there she rediscovered the health and flavor of her mother's traditional cooking. That journey is where the idea for Balinjera was born: a place that brings Ethiopian-Jewish cuisine to the heart of Tel Aviv. At Balinjera you do not only order a dish. You open the table, tear injera by hand and eat together.",
      press: {
        eyebrow: "In the press",
        title: "What they wrote about us",
        body: "Since we opened in 2015, newspapers, guides and magazines in Israel and abroad have written about Balinjera. Here are some of those pieces, each with a link.",
        sourceLangLabels: { he: "In Hebrew", en: "In English" },
        readLabel: "Read",
        summaries: {
          "rest-sigd-2026": "Featured in a round-up of Ethiopian restaurants for the Sigd holiday.",
          "jns-2026": "The Abayudaya menu we served for ANU Museum's Hidden Communities week.",
          "ynet-2025": "Balinjera opens a feature on five Ethiopian-Israeli women restaurateurs breaking old stereotypes.",
          "hadassah-2025": "A piece on Ethiopian-Israeli chefs and restaurateurs, featuring our vegetarian platter.",
          "travel-insighter-2024": "One of six recommended restaurants by the Carmel Market and Kerem HaTeimanim.",
          "timeout-vegan-2023": "Listed among the best vegan restaurants in Tel Aviv.",
          "jpost-2022": "A full review of the platters, the stews and the injera.",
          "israel21c-2022": "Listed among ten recommended Ethiopian eateries in Israel.",
          "timeout-sigd-2021": "First of five Ethiopian restaurants picked for Sigd.",
          "ynet-2021": "An interview with Fanta on spices, memories and Ethiopian cooking.",
          "taste-2018": "A feature on Ethiopian Jewish cooking in Israel, with Fanta and the off-menu dishes Balinjera makes for regulars.",
          "mako-2015": "A first look at the new restaurant in Kerem HaTeimanim.",
          "timeout-2015": "An early report: Time Out announces \"a first Ethiopian chef restaurant\" for Kerem HaTeimanim.",
          "secret-tel-aviv": "The city guide recommends Balinjera as a colourful spot by the market, with a short menu built around injera.",
          asif: "Recommended by Asif, the Culinary Institute of Israel.",
        },
      },
    },
    eventsPage: {
      eyebrow: "Events at Balinjera",
      title: "Ethiopian events and catering",
      body: "The restaurant is suited for family gatherings, birthdays, team meals and tasting experiences around Ethiopian cuisine. We keep the warm character of the place, with a menu based on fresh injera, meat or vegan stews and a table that invites everyone to eat together. Shared platters let us scale the quantity to the size of your group, from a couple's dinner to a large gathering.",
      options: [
        "Group meals around a shared table",
        "Introductory tastings of Ethiopian cuisine",
        "Meat or vegan menu according to the event style",
        "Platters scaled to your group, large or small",
      ],
      ctaTitle: "Planning an event?",
      ctaBody:
        "Send us the details and we will shape a meal that fits the group, timing and hosting style.",
      eventSeo: {
        eyebrow: "Tourist events at a kosher Ethiopian restaurant in Tel Aviv",
        title:
          "A cultural Ethiopian dining experience in historic Kerem HaTeimanim",
        body: [
          "Balinjera hosts tourist events, cultural tasting meals, birthdays, family gatherings and team lunches in Kerem HaTeimanim, one of Tel Aviv's most historic neighborhoods beside Carmel Market. The experience is built around fresh injera, shared platters, Ethiopian-Jewish tradition and warm local hospitality.",
          "For groups looking for a memorable food experience in Tel Aviv, Balinjera offers vegan and meat options, colorful stews and a table designed for eating together, making it a natural stop for visitors who want to discover Ethiopian cuisine in a historic local setting.",
          "Beyond hosting at the restaurant, Balinjera offers Ethiopian catering for private events in Tel Aviv: birthdays, conferences, corporate dinners, and family gatherings. We arrive with a full menu, fresh injera, and the warm atmosphere that turns every event into a memorable experience.",
          "We recommend reaching out in advance, especially for larger groups or in-demand dates, so we can coordinate the space, menu and serving style that fit your event.",
        ],
      },
      form: {
        title: "Tell us about the event",
        body: "Fill in the details and we'll get back to you shortly to plan the event together.",
        submit: "Send details",
        sending: "Sending…",
        success: "Your request has been sent, we'll contact you very soon!",
        error:
          "Something went wrong. Please try again in a moment or call us and we'll be glad to help.",
        consent: "I agree to be contacted about this event request.",
        fields: {
          name: {
            label: "Full name",
            placeholder: "How should we address you?",
          },
          email: {
            label: "Email",
            placeholder: "name@example.com",
          },
          phone: {
            label: "Phone",
            placeholder: "050-000-0000",
          },
          date: {
            label: "Preferred date",
            placeholder: "Choose a date",
          },
          guests: {
            label: "Group size",
            placeholder: "For example 18",
          },
          message: {
            label: "What should we know?",
            placeholder:
              "Event type, preferred time, food preferences and anything that will help us respond.",
          },
        },
      },
    },
    menuPage: {
      title: "The Balinjera menu",
      body: "Balinjera serves traditional Ethiopian dishes built around fresh teff injera: vegan and meat injera platters, tibs, doro wat, siga wat and firfir, with authentic Ethiopian flavors.",
      sections: [
        {
          title: "Food menu",
          items: [
            {
              name: "Nefro salad",
              description: "Wheat salad with herbs and cranberries",
              price: "60 ₪",
            },
            {
              name: "House salad",
              description:
                "Lettuce, onion, cilantro and mint, with olive oil and house tahini dressing",
              price: "62 ₪",
            },
            {
              name: "Eggplant with Ethiopian tahini",
              description: "Organic Ethiopian tahini and Ethiopian salsa",
              price: "55 ₪",
            },
            {
              name: "Injera firfir",
              description: "Salad with small pieces of injera",
              price: "60 ₪",
            },
            {
              name: "Firfir",
              description:
                "Pieces of injera stir-fried with onion and berbere, a spicy Ethiopian seasoning",
              price: "65 ₪",
            },
            {
              name: "Green dish",
              description: "Herbs and pieces of injera with avocado",
              price: "70 ₪",
            },
            {
              name: "Small organic Ethiopian tahini bowl",
              description: "Seasoned with a unique spice blend",
              price: "35 ₪",
            },
            {
              name: "Special hot peppers plate",
              price: "25 ₪",
            },
            {
              name: "Dabo",
              description: "Ethiopian bread, pieces of bread with a unique seasoning",
              price: "20 ₪",
            },
            {
              name: "Soup of the day",
              description: "Vegan add-on 28 ₪ / meat add-on 55 ₪",
              price: "40 ₪",
            },
            {
              name: "Balinjera shiro",
              description: "Injera with shiro and fresh hot pepper",
              price: "55 ₪",
            },
            {
              name: "Vegan Balinjera for one",
              description:
                "Choose 4 vegan toppings made from legumes and cooked vegetables",
              price: "65 ₪",
            },
            {
              name: "Vegan Balinjera for two",
              description:
                "Choose 7 vegan toppings made from legumes and cooked vegetables",
              price: "120 ₪",
            },
            {
              name: "Ram injera",
              description: "Meat dishes, injera, 3 vegetarian sides and a small salad",
              price: "150 ₪",
            },
            {
              name: "Meat Balinjera for two",
              description:
                "Choose 2 meats, 2 injeras, 4 vegetarian sides and a small salad",
              price: "155 ₪",
            },
            {
              name: "Balinjera Festival",
              description:
                "7 vegan sides, 3 meat dishes, a large salad and Ethiopian tahini (serves 3)",
              price: "220 ₪",
            },
            {
              name: "Balinjera tibs for one",
              description:
                "Meat cubes stir-fried in a pan with hot pepper and onion, 2 vegetarian sides and a small salad",
              price: "90 ₪",
            },
            {
              name: "Balinjera tibs for two",
              description:
                "Meat cubes stir-fried in a pan with hot pepper and onion, 2 vegetarian sides and a small salad",
              price: "160 ₪",
            },
            {
              name: "Siga wat",
              description:
                "Spicy or mild beef stew with onion, garlic and Ethiopian seasoning, served with 2 vegan sides",
              price: "80 ₪",
            },
            {
              name: "Siga firfir",
              description:
                "Pieces of injera with meat in red sauce, served with 3 vegan sides",
              price: "70 ₪",
            },
            {
              name: "Doro wat",
              description:
                "Chicken stew with egg, onion, garlic and hot spicy seasoning, served with 2 vegan sides",
              price: "70 ₪",
            },
          ],
        },
        {
          title: "Business lunch",
          items: [
            {
              name: "Vegan Balinjera business for one",
              description: "7 vegan toppings and a small salad",
              price: "70 ₪",
            },
            {
              name: "Meat Balinjera business for one",
              description: "Choice of meat, 4 vegetarian sides and a small salad",
              price: "82 ₪",
            },
          ],
        },
        {
          title: "Soft drinks",
          items: [
            { name: "Neviot water", price: "7 ₪" },
            { name: "Kinley soda", price: "8 ₪" },
            { name: "Lemonade", price: "15 ₪" },
            { name: "Prigat orange / Prigat grapefruit", price: "9 ₪" },
            { name: "Fuzetea", price: "12 ₪" },
            { name: "Coca-Cola / Zero / Diet", price: "12 ₪" },
            { name: "Fanta", price: "12 ₪" },
            { name: "Sprite", price: "12 ₪" },
          ],
        },
        {
          title: "Hot drinks",
          items: [
            { name: "Buna cup - Ethiopian coffee", price: "10 ₪" },
            { name: "Shai - spiced tea", price: "15 ₪" },
            { name: "Shai - spiced tea + ginger", price: "18 ₪" },
            { name: "Jebena - pot of buna (Ethiopian coffee)", price: "35 ₪" },
          ],
        },
        {
          title: "Alcohol",
          items: [
            { name: "Ethiopian beer", price: "23 ₪" },
            { name: "Arak", price: "40/25 ₪" },
            { name: "Cocktail", price: "50 ₪" },
            { name: "Whiskey", price: "50 ₪" },
            { name: "Wine - glass / bottle", price: "32/120 ₪" },
          ],
        },
      ],
    },
    blogPage: {
      eyebrow: "Balinjera Blog",
      title: "Stories, flavors and tradition from the Ethiopian kitchen",
      body: "The blog makes room for the stories behind the food: injera, teff, shared eating and the flavors that connect Ethiopian tradition with life in Tel Aviv.",
      articleEyebrow: "From the blog",
      backLabel: "Back to the blog",
      posts: [
        {
          slug: "injera-heart-of-meal",
          title: "What is injera? Ethiopia's teff flatbread",
          excerpt:
            "Injera is Ethiopia's tangy teff flatbread: plate, utensil and bread. How it is fermented and baked, how it is eaten, and where to try it in Tel Aviv.",
          publishedAt: "2026-06-22",
          modifiedAt: "2026-12-01",
          relatedSlug: "injera-gluten-free",
          body: [
            {
              heading: "What is injera?",
              paragraphs: [
                "Injera is Ethiopia's national bread: a flat, round, thin bread with a spongy texture and a gentle sour taste. In Hebrew the name is spelled several ways, but it is always the same bread. Both Ynet and Maariv compare it to Yemeni lahoach, a comparison that feels especially natural in Kerem HaTeimanim, the Yemenite Quarter, where Balinjera stands.",
                "Anyone who meets it only as bread on the side misses its real role. Ynet described it as the bread that is also the plate, and Maariv told how diners tear off pieces, gather the side dishes with them and eat. According to Ynet, an Ethiopian meal is usually built from three or four dips resting on the injera. It is the base of the meal, the surface that holds the stews, the tool used to gather every bite and the reason everyone connects to the same platter.",
                "A 2020 review in the Journal of Ethnic Foods defines injera as a fermented staple usually made from teff flour, and notes that almost all Ethiopians eat it at least once a day. Teff is a small, nourishing grain that has shaped Ethiopian kitchens for generations.",
              ],
            },
            {
              heading: "Where injera's sour taste comes from",
              paragraphs: [
                "The tang is the first thing you notice in a bite, and it does not come from seasoning. It comes from fermentation: the teff batter is fermented with a starter, much like sourdough bread. As Elazar Tamano's recipe on Asif, the Culinary Institute of Israel, explains, injera's familiar tang comes from a teff sourdough starter. Ynet likewise puts the sour taste and smell down to the long fermentation the dough goes through.",
                "Fermentation also shapes the texture. According to the Exploratorium, San Francisco's science museum, it gives injera its airy, bubbly texture along with a mild sourness. That texture is what lets injera soak up soft stews, sauces and spices so well.",
                "Teff itself comes in more than one kind. Ynet explains that there are two types of teff, light and brown, and that Ethiopians mostly use the light one, which is easier to digest. The same Asif recipe offers both options: white or brown teff.",
              ],
            },
            {
              heading: "How injera is traditionally made",
              paragraphs: [
                "The base is simple: teff flour and water. What takes patience is the fermentation. First a starter is made, and only then the batter itself, which ferments until it is ready to bake.",
                "How long does it take? The answer changes from kitchen to kitchen. In Asif's recipe the starter is tended for about five days, and the injera itself takes about two more. In Ynet's recipe the dough ferments outside the fridge for four days in winter and two in summer. And in Maariv's piece, Hana Tamano prefers to let the dough ferment for only two days rather than the usual four, so the injera does not turn too sour and gets a more delicate taste.",
                "The batter is poured onto a large round griddle. Maariv describes the mogogo, an extra-large electric griddle of clay or iron. As it cooks, small holes open on the surface of the injera, and according to the Exploratorium they are the sign that it is ready, with no need to peek underneath.",
                "According to the Journal of Ethnic Foods review, the steps of preparation, from processing the grain to baking, are still largely done with traditional know-how. It is a craft learned in the kitchen, not from a book.",
              ],
            },
            {
              heading: "Injera at Balinjera",
              paragraphs: [
                "Our injera is fresh, and we make it every day. It is made from teff flour; anyone wondering what that means for gluten will find the details in our post on injera and gluten. Every platter at Balinjera is served on injera, and it does not take over the dish but balances it: it softens heat, absorbs rich stews and brings out the flavor of legumes, vegetables and meat.",
                "Some dishes on the menu are built on the injera itself: firfir, injera firfir, siga firfir and the green dish, and alongside them Balinjera shiro, which is served on injera. We cover the firfir dishes in more detail in our post on siga wat and tibs.",
                "Balinjera is in Kerem HaTeimanim, next to Carmel Market, and it is the place to taste fresh injera the way it is meant to be: at the center of the table.",
              ],
            },
            {
              heading: "Eating from one platter",
              paragraphs: [
                "In Ethiopian tradition, the shared platter is more than a serving style. It expresses hospitality, trust and closeness. Elazar Tamano notes on Asif that in Ethiopian culture it is considered rude to eat individually portioned dishes, and that traditionally everyone ate from the same tray, covered by a large injera. Still, he adds, time and place have changed this tradition, and individual-sized injeras are welcome today. Maariv describes the mesob, the low round tray the injera is laid on.",
                "According to The Cultural Atlas, everyone serves themselves from the platter with the right hand, using injera as a scoop. And there is a custom that is hard to forget: gursha. The host or another diner hand-feeds the guest, placing the tastiest bites in their mouth, as a sign of respect. The order of serving says something too: people are served by age or status, with the eldest and most esteemed guests first. Anyone who wants to learn the technique step by step will find it in our guide on how to eat injera.",
                "That is why, for us, every table starts with injera. The name Balinjera itself means eating together, and first-time guests quickly discover that injera is not a side dish. It is how the meal begins, opens up and stays in memory.",
              ],
            },
          ],
          relatedLink: { label: "Explore the full menu", path: "/menu" },
          sources: [
            {
              label: "Ynet: Food - 3 recipes from the Ethiopian kitchen (Hebrew, 2014)",
              url: "https://www.ynet.co.il/articles/mobile/0,7340,L-4520202,00.html",
            },
            {
              label: "Maariv: From Ethiopia with love, a taste of Ethiopian cooking for Sigd (Hebrew, 2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "ASIF - Culinary Institute of Israel: Elazar Tamano's injera",
              url: "https://asif.org/en/recipes/injera-ethiopian-flatbread/",
            },
            {
              label: "Journal of Ethnic Foods: Injera (An Ethnic, Traditional Staple Food of Ethiopia) - A review (2020)",
              url: "https://journalofethnicfoods.biomedcentral.com/articles/10.1186/s42779-020-00069-x",
            },
            {
              label: "Exploratorium: Injera",
              url: "https://annex.exploratorium.edu/cooking/bread/recipe-injera.html",
            },
            {
              label: "The Cultural Atlas: Ethiopian Culture - Etiquette",
              url: "https://theculturalatlas.org/articles/a8dd883c-565f-45b7-bed2-c9a44f7011ea",
            },
          ],
        },
        {
          slug: "eat-together-balinjera",
          title: "How people eat together at Balinjera",
          excerpt:
            "Balinjera is built around the idea of an open table: a shared platter, hands around the food and conversation that moves at a natural pace.",
          publishedAt: "2026-06-22",
          modifiedAt: "2026-06-22",
          relatedSlug: "balinjera-tel-aviv-since-2015",
          body: [
            {
              heading: "Why the place is called Balinjera",
              paragraphs: [
                "The name Balinjera carries the central idea of the place: eating together. In a traditional Ethiopian meal, the food is not built as separate plates for each guest, but as a platter opened in the center of the table and shared by everyone.",
                "When a platter arrives, everyone sees the same colors and flavors: legume stews, seasoned vegetables, rich sauces, meat or vegan dishes and fresh injera holding everything together. Choosing what to take, how to combine flavors and when to return for another bite happens naturally through conversation.",
              ],
            },
            {
              heading: "How shared eating changes the experience",
              paragraphs: [
                "That experience changes the relationship with the food. Instead of individual plates that separate the diners, there is one shared center that brings them closer. Hands move around the same platter, each bite is a little different, and the meal feels less like a fixed order and more like a living encounter.",
                "At Balinjera, keeping that rhythm matters to us. We want guests to feel comfortable asking, tasting, sharing and discovering new flavors. Someone who is new to Ethiopian food can begin slowly, take a small bite, understand the heat, the tang and the depth, and then build a personal combination.",
              ],
            },
            {
              heading: "Who a shared meal at Balinjera suits",
              paragraphs: [
                "Shared eating works especially well for family meals, friends, groups who want to try something new and even solo guests who want to feel part of a warm place. The food is colorful, but the experience is not only about color. It is built by the way the table opens and by how people respond to it.",
                "In the heart of Tel Aviv, near Carmel Market and Kerem HaTeimanim, we try to keep the feeling of an open home. Balinjera is a small restaurant, but its table is wide: Ethiopian tradition, natural ingredients, fresh injera and hospitality that reminds us that good food does more than satisfy. It brings people together.",
              ],
            },
          ],
          relatedLink: { label: "For events and groups", path: "/events" },
        },
        {
          slug: "kosher-ethiopian-food-carmel-market",
          title: "Kosher restaurant near Carmel Market",
          excerpt:
            "Balinjera, next to Carmel Market, is certified kosher by the Rabanut Tel Aviv (Regila): a meat restaurant with no dairy, many vegan dishes and teff injera.",
          publishedAt: "2026-07-19",
          modifiedAt: "2026-12-15",
          relatedSlug: "kerem-hateimanim-guide",
          body: [
            {
              heading: "Kerem HaTeimanim as a base for discovering Ethiopian cuisine",
              paragraphs: [
                "Kerem HaTeimanim, the small neighborhood beside Carmel Market, is one of the more interesting corners of Tel Aviv for discovering cuisines from different traditions. Among the stalls and narrow streets there is also a relatively quiet corner that offers something different: traditional Ethiopian cooking, with the aroma of spices, fresh injera and colorful platters.",
                "The closeness to Carmel Market makes a visit easy: you can combine a walk through the market with a meal that brings a completely different world of flavor. It is also where Balinjera operates - a small restaurant that tries to keep the home-style feeling of the food it serves.",
              ],
            },
            {
              heading: "What kosher Ethiopian food actually means",
              paragraphs: [
                "Kosher Ethiopian food combines Ethiopian cooking tradition with kosher rules. At Balinjera that means a kosher certificate from the Rabanut Tel Aviv (Regila standard), and operating as a meat restaurant with no dairy products on the premises. That way you can enjoy the traditional stews without giving up kosher observance.",
                "Anyone familiar with Ethiopian cuisine knows it is built around seasoned legume and vegetable stews alongside meat dishes, all served together on injera. That combination allows for a varied menu with both vegan options and meat dishes, all under one roof and one kosher menu.",
              ],
            },
            {
              heading: "Balinjera in Secret Tel Aviv's kosher restaurant guide",
              paragraphs: [
                "Secret Tel Aviv's guide to the city's kosher restaurants, last updated in September 2026, starts from a simple point: kosher dining in Tel Aviv has long gone beyond one meat restaurant and one dairy restaurant. There is kosher sushi, Asian, Italian and burgers, and according to the guide there is no need to travel to Jerusalem for a good kosher meal. Some thirty restaurants are sorted by type: meat, dairy, Asian, street food and more.",
                "Balinjera appears in the guide at 4 Malan Street, in the heart of the busy market. It is interesting to see how each version of the guide files it: in the English version it sits in the Middle-Eastern restaurants section, and in the Hebrew version in the African and Mediterranean section, under a heading that calls it an \"Ethiopian meat kitchen\". That matches how the restaurant runs: Tel Aviv Rabbinate, regular kashrut, meat restaurant with no dairy.",
                "The guide's description speaks of a short menu built mainly around large injera made from teff flour, with lentils, meat and herb salads, and of a colorful ceiling and a simple Ethiopian setting. Among the dishes it singles out the eggplant cream with organic tahini, and to end the meal it recommends Ethiopian coffee or spiced tea. On the Secret Tel Aviv site, Balinjera also appears among the city's recommended restaurants, as a colorful spot in the heart of the market.",
              ],
            },
            {
              heading: "What The Jerusalem Post wrote about a meal at Balinjera",
              paragraphs: [
                "In December 2022, The Jerusalem Post published a full review of Balinjera. The writer, who had eaten there before, described a restaurant that is not large, at the corner of Malan and HaKovshim streets near Carmel Market, with a colorful interior and seats outside. When he arrived, Fanta was telling her story to a Birthright group. According to the review, the restaurant is kosher, under rabbinate supervision.",
                "To the table came eggplant with Ethiopian tahini and salsa, alongside dabo, a sweet and fluffy bread. Then came a platter of eight stews on teff-flour injera, which the writer described as sweet and tangy, ranging from savory to spicy, and a simple salad with lemon and olive oil. To drink: an Ethiopian beer and tea with a hint of cinnamon. On eating without cutlery, he wrote that the injera replaces the fork and the phones get put away. First-timers will find the technique step by step in our guide on how to eat injera.",
                "The review also told Fanta's story: she left her job as a lawyer at the prosecutor's office to open the restaurant, and the review presented the food as her way of reconnecting with her roots. In the same spirit that also appears on Secret Tel Aviv, the writer saw Balinjera as an expression of something good in Israeli culture: Jews from many countries sharing traditional recipes with one another.",
              ],
            },
            {
              heading: "Why it's worth starting with injera",
              paragraphs: [
                "The injera prepared at Balinjera is fresh, made from teff flour, and naturally gluten free. It is not just the bread that accompanies the meal, but the foundation the entire experience is built on - the surface you gather the stews from by hand, and the reason the meal becomes a shared one.",
                "For anyone visiting the Carmel Market and Kerem HaTeimanim area for the first time, a kosher Ethiopian meal at Balinjera is a pleasant way to get to know a different cuisine, without straying far from the vibrant heart of Tel Aviv.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "Secret Tel Aviv: Best Kosher Restaurants in Tel Aviv (2026)",
              url: "https://www.secrettelaviv.com/magazine/blog/toptens/kosher-restaurants-in-tel-aviv",
            },
            {
              label: "Secret Tel Aviv: The best kosher restaurants in Tel Aviv (Hebrew, 2026)",
              url: "https://www.secrettelaviv.com/magazine/blog/toptens/%D7%94%D7%9E%D7%A1%D7%A2%D7%93%D7%95%D7%AA-%D7%94%D7%9B%D7%A9%D7%A8%D7%95%D7%AA-%D7%94%D7%9B%D7%99-%D7%A9%D7%95%D7%95%D7%AA-%D7%91%D7%AA%D7%9C-%D7%90%D7%91%D7%99%D7%91",
            },
            {
              label: "Secret Tel Aviv: Balinjera",
              url: "https://www.secrettelaviv.com/best/tags/best-restaurants/balinjera",
            },
            {
              label: "The Jerusalem Post: Balinjera: Authentic Ethiopian food in Tel Aviv - review (2022)",
              url: "https://www.jpost.com/food-recipes/article-723818",
            },
          ],
        },
        {
          slug: "ethiopian-catering-events-tel-aviv",
          title: "Ethiopian catering for events in Tel Aviv",
          excerpt:
            "Ethiopian catering brings shared platters, fresh injera and a meal that involves every guest: a good fit for many kinds of events in Tel Aviv.",
          publishedAt: "2026-07-19",
          modifiedAt: "2026-12-28",
          relatedSlug: "ethiopian-dishes-glossary",
          body: [
            {
              heading: "What makes Ethiopian catering different",
              paragraphs: [
                "Standard catering tends to be built around individual plates served separately to each guest. Ethiopian catering works differently: the shared platter is at the center, and every guest eats from it together using injera. It is not only a serving style, but an experience that encourages conversation and interaction around the table.",
                "At Balinjera we bring that approach to private events in Tel Aviv, with meat and vegan stews alongside each other. That makes it easy to fit the meal to a group where some guests eat meat and others don't. The dishes come from our menu at the restaurant, so reading it is the best place to start.",
              ],
            },
            {
              heading: "What kind of events suit Ethiopian catering",
              paragraphs: [
                "Ethiopian catering suits a wide range of events: birthdays, conferences, team meals and family gatherings. The colorful, experiential nature of the food makes it an especially good choice for events that want to offer guests something different from a standard meal.",
                "Because the platters are shared, it is easy to scale the quantity to the size of the event, from a small family meal to a larger gathering. We recommend reaching out in advance so we can coordinate the menu and serving style together.",
              ],
            },
            {
              heading: "Building platters for a group",
              paragraphs: [
                "The restaurant menu gives a good idea of what goes on a platter. For a vegan platter for two, you choose 7 toppings made from legumes and cooked vegetables. A meat platter for two has 2 meats of your choice, 2 injeras, 4 vegetarian sides and a small salad. The Balinjera Festival serves 3, with 7 vegan sides, 3 meat dishes, a large salad and Ethiopian tahini.",
                "A mixed group can combine vegan and meat platters. These are restaurant dishes, not catering packages: they help you work out what you like, and we settle the event menu together.",
              ],
            },
            {
              heading: "At the restaurant or at your place",
              paragraphs: [
                "At the restaurant, you sit around a shared table in Kerem HaTeimanim, beside Carmel Market. It works well for birthdays, team meals, family gatherings and a first taste of Ethiopian cooking.",
                "Would you rather host? For private events in Tel Aviv, the whole meal comes to you, from the stews and sides to the fresh injera made from teff flour. If your group is large or your date is a busy one, get in touch early.",
              ],
            },
            {
              heading: "What to tell us in the inquiry form",
              paragraphs: [
                "The form on the events page asks for your name, email, phone number, preferred date and number of guests. Not sure yet how many you will be? Put an estimate and say so in the message.",
                "In the message itself, tell us what you are celebrating or what type of event it is, what time suits you, whether you want to sit at the restaurant or host at your place, whether you would like meat, vegan or both, and any food preferences among your guests. For example: “Birthday dinner, at our home, half the guests are vegan.” We will get back to you and plan it together from there.",
              ],
            },
          ],
          relatedLink: { label: "Visit the events page", path: "/events" },
        },
        {
          slug: "ethiopian-dishes-glossary",
          title: "Ethiopian dishes glossary: wat, firfir, shiro",
          excerpt:
            "Wat, tibs, firfir and shiro, plus injera, berbere and dabo: what's in each Ethiopian dish, which ones are spicy and how to order on a first visit.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-01",
          relatedSlug: "siga-wat-tibs-ethiopian-stew",
          body: [
            {
              heading: "The basics: injera, berbere and dabo",
              paragraphs: [
                "Before the dishes themselves, three words are worth knowing, because they come up across the whole menu. Injera is the flatbread the entire meal is served on, made fresh here from teff flour. Berbere is the Ethiopian spice blend that gives many stews their red color and their characteristic heat. Dabo is a regular Ethiopian bread served alongside the dishes.",
                "The difference between injera and dabo matters beyond taste: injera is made from teff flour and is naturally gluten free, while dabo is an ordinary wheat bread. Anyone avoiding gluten should keep that distinction in mind.",
              ],
            },
            {
              heading: "The stews: wat, tibs and firfir",
              paragraphs: [
                "Wat is the general name for a slow-cooked Ethiopian stew. Doro wat is a chicken stew with egg, onion, garlic and a spicy, piquant seasoning. Siga wat is the beef equivalent - onion, garlic and Ethiopian seasoning - and it can be ordered spicy or mild.",
                "Tibs works differently: instead of long cooking, it is a cut of meat sautéed in a pan with onion and a distinctive seasoning. Firfir is built on pieces of injera themselves, sautéed with onion and berbere - so here the injera is not just the base, it is the dish.",
              ],
            },
            {
              heading: "Shiro and the vegan side",
              paragraphs: [
                "Shiro is one of the best-loved dishes in Ethiopian cooking - a thick, gentle stew of ground legumes, served here with injera and fresh hot pepper. It is a particularly good starting point for anyone who would rather skip meat.",
                "If choosing feels hard, the shared platters solve it: they arrive with several sides at once, so you can taste a range without committing to one dish. That is also the traditional way to eat - everyone from the same platter.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
        },
        {
          slug: "vegan-ethiopian-carmel-market",
          title: "Vegan Ethiopian food near Carmel Market",
          excerpt:
            "Ethiopian cooking is one of the most vegan-friendly cuisines: what to order at Balinjera, and why kosher, vegan and Ethiopian together is a rare combination.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-15",
          relatedSlug: "kosher-ethiopian-food-carmel-market",
          body: [
            {
              heading: "Why Ethiopian cooking suits vegans",
              paragraphs: [
                "A large part of traditional Ethiopian cooking is already built around legumes, vegetables and spices - not as a substitute for meat, but as a foundation in its own right. The result is that a vegan Ethiopian menu is not a reduced version of the regular one, it is a central part of it.",
                "At Balinjera that shows up in practice: there are dedicated vegan platters alongside the meat dishes, and the injera itself - the base of every meal - is made from teff flour.",
              ],
            },
            {
              heading: "What to order",
              paragraphs: [
                "The vegan platters are built around several sides served together: there is a single-portion option with four vegan sides of your choice, and a platter for two with seven sides - a mix of legumes and cooked vegetables. The business menu also includes a vegan platter for one with seven sides and a small salad.",
                "Alongside the platters you can add dishes like shiro, eggplant with Ethiopian tahini, or the house salad. If you want to taste widely in a single meal, the shared platter is the most efficient way to do it.",
              ],
            },
            {
              heading: "Balinjera in Tel Aviv's vegan restaurant guides",
              paragraphs: [
                "In 2023 Time Out Israel put Balinjera on its list of the best vegan restaurants in Tel Aviv, one of thirteen places on the list. The guide presents it as a kosher restaurant specializing in Ethiopian cuisine that suits vegetarians, vegans and meat eaters alike: vegetable stews, meat plates and a wide choice of sides, all with injera made from teff flour. Time Out also notes that the name is about togetherness, the idea that Ethiopian food brings people, flavors and culture together.",
                "Spinach, a vegan food guide with city guides and a map app, gives Balinjera its \"Outstanding for vegans\" grade and describes a place with a clear focus on vegan-friendly platters and a clearly marked menu. Its top pick is the vegan platter for one, and it describes platters built on lentils, vegetables and injera. For groups that mix vegans and meat eaters, Spinach suggests ordering the vegan and meat dishes separately, which is exactly how the menu is built: dedicated vegan platters alongside the meat dishes.",
              ],
            },
            {
              heading: "Injera and legume stews: the Asif recommendation",
              paragraphs: [
                "ASIF, the Culinary Institute of Israel, also recommends Balinjera, in a recommendation by Ruthie Rousso. It introduces Fanta, who brings Ethiopian flavors to the edge of Carmel Market, and describes the tangy injera with plenty of stews to dip it into, among them cabbage, potato and lentil stews. Stews like these, of legumes and cooked vegetables, are what make up the vegan platters described above.",
                "According to Asif, sharing is encouraged here and the food is not overly spicy, which is worth knowing if you are wary of heat on a first encounter with Ethiopian cooking. Rousso describes the place as right for a quick light lunch or a relaxed evening with friends. And if it is your first visit, our guide on how to eat injera walks you through tearing the injera and scooping up the stews.",
              ],
            },
            {
              heading: "The rare part: kosher and vegan",
              paragraphs: [
                "Balinjera is a kosher meat restaurant, which means there are no dairy products on the premises at all. For vegan diners that is actually an advantage: there is no risk of mixing with dairy in the kitchen.",
                "The combination of Ethiopian cooking, kosher certification and a wide vegan selection is not an easy one to find in Tel Aviv - certainly not within walking distance of Carmel Market.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "Time Out Israel: The best Tel Aviv vegan restaurants (2023)",
              url: "https://www.timeout.com/israel/restaurants/the-best-vegan-restaurants-in-tel-aviv",
            },
            {
              label: "Spinach: Balinjera (2026)",
              url: "https://spinach.guide/venues/balinjera-218425/",
            },
            {
              label: "ASIF - Culinary Institute of Israel: Balinjera, recommended by Ruthie Rousso",
              url: "https://asif.org/en/restaurants/balinjera/",
            },
          ],
        },
        {
          slug: "how-to-eat-injera",
          title: "How to eat injera: a first-visit guide",
          excerpt:
            "Tear, pinch, gather: how to eat injera with your hands, which hand to use and what to expect from a shared Ethiopian platter on your first visit.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-28",
          relatedSlug: "injera-heart-of-meal",
          body: [
            {
              heading: "What arrives at the table",
              paragraphs: [
                "Injera is eaten by hand, usually from one injera platter for the whole table. Our menu has platters for one, two and three people, vegan and meat, and they are all eaten the same way.",
                "In a traditional Ethiopian meal, no individual plate arrives for each guest. Instead a large shared platter comes out: the injera is spread across it, and the different stews are placed on top in separate mounds, each with its own color and flavor.",
                "Alongside the platter there are usually additional injeras, rolled or folded. Those are the tools: you tear from them the pieces you eat with.",
              ],
            },
            {
              heading: "How to eat injera, step by step",
              paragraphs: [
                "Start by washing your hands, because from here on they are the cutlery. With your right hand, tear a small piece from the rolled injera, lay it over one of the stews, pinch up a little and eat it all in one bite. Then tear a fresh piece and move on to the next stew.",
                "There is no fixed order. You can combine two stews in the same bite and go back to whichever you liked. And don't skip the injera at the bottom of the platter: according to the food magazine Food Republic it gets eaten too, once it has absorbed the flavors of the stews.",
              ],
            },
            {
              heading: "Table manners: right hand, one platter, gursha",
              paragraphs: [
                "Rough Guides writes that in Ethiopia everyone shares one plate and eats with the right hand only. The Cultural Atlas adds that you never eat or pass food with the left hand alone, and that guests are sometimes brought a bowl to wash their hands at the table.",
                "Even a shared platter has its borders. According to the Israeli daily Maariv, the head of the family breaks the injera first and gives the first bite to the mother of the family, and only then serves the others. From there, each person eats from their own side of the platter and does not stray into a neighbor's. What about a separate plate? Elazar Tamano says on the Asif website that individual portions are considered rude in Ethiopian culture, but that the custom has changed with time and place.",
                "And if someone holds a bite right up to your mouth, that is gursha. The word means \"mouthful\" in Amharic, according to Hadassah Magazine, where chef Beejhy Barhany describes the gesture as hospitality: giving a guest the best bite you have, from your fingertips. According to The Cultural Atlas it is a sign of respect, and the polite response is to smile and accept.",
              ],
            },
            {
              heading: "What to order the first time",
              paragraphs: [
                "If you want to taste a bit of everything, start with a platter. The vegan Balinjera for one comes with 4 toppings of your choice and the vegan one for two with 7, from a range of legumes and cooked vegetables. With the meat Balinjera for two you choose 2 meats, and they come with 2 injeras, 4 vegetarian sides and a small salad. Three of you? The Balinjera Festival serves 3.",
                "Prefer a single dish? Shiro is a gentle place to start, and it comes with injera and fresh hot pepper. Siga wat, a beef stew, can be ordered spicy or mild. Doro wat, a chicken stew with egg, is a spicy dish.",
              ],
            },
            {
              heading: "A few things worth knowing",
              paragraphs: [
                "If it is your first time, start with small bites and get a feel for the heat levels. Some stews are more piquant than others, and you can ask us what is spicy and what is mild before ordering.",
                "Most importantly: eating from the same platter is not just a technique, it is the whole idea. That is why the restaurant is called Balinjera: to eat together.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
            {
              label: "Rough Guides: Food and drink in Ethiopia",
              url: "https://www.roughguides.com/destinations/africa/ethiopia/eating-and-drinking",
            },
            {
              label: "The Cultural Atlas: Ethiopian Culture - Etiquette",
              url: "https://theculturalatlas.org/ethiopian-culture/ethiopian-culture-etiquette",
            },
            {
              label: "Maariv: From Ethiopia with love, a taste of Ethiopian cooking for Sigd (Hebrew, 2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "ASIF - Culinary Institute of Israel: Elazar Tamano's injera",
              url: "https://asif.org/en/recipes/injera-ethiopian-flatbread/",
            },
            {
              label: "Hadassah Magazine: An Ethiopian 'Mouthful' From Beejhy Barhany (2025)",
              url: "https://www.hadassahmagazine.org/2025/02/20/an-ethiopian-mouthful-from-beejhy-barhany/",
            },
          ],
        },
        {
          slug: "injera-gluten-free",
          title: "Is injera gluten-free? What to know about teff",
          excerpt:
            "Teff is naturally gluten free, and our injera is made fresh from teff flour. What on our menu does contain gluten, and when to call us before you come.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-09-29",
          relatedSlug: "vegan-ethiopian-carmel-market",
          body: [
            {
              heading: "Teff - the grain behind injera",
              paragraphs: [
                "Teff is a small grain that has been grown in Ethiopia for generations, and it is the traditional base for injera. Unlike wheat, rye and barley, teff contains no gluten naturally.",
                "The injera at Balinjera is made fresh from teff flour. So the injera itself is gluten free - and that is not a special adaptation we made, it is simply the traditional way to prepare it.",
              ],
            },
            {
              heading: "What on the menu does contain gluten",
              paragraphs: [
                "It is worth being precise: the fact that the injera is gluten free does not make the whole menu gluten free. Dabo, for instance, is a regular wheat-based Ethiopian bread. The nefro salad is also wheat-based.",
                "So the simple recommendation is this: if you avoid gluten, order the dishes served on injera, and skip the dabo and the nefro salad.",
              ],
            },
            {
              heading: "If you have a significant sensitivity",
              paragraphs: [
                "The information here refers to the ingredients of the dishes themselves. If you have a significant medical sensitivity or celiac disease, we recommend calling us before you come and asking directly - that way we can answer precisely about the dish you have in mind.",
                "It is better to ask in advance than to rely on a general assumption, and we are glad to help you choose.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
        },
        {
          slug: "ethiopian-coffee-buna",
          title: "Buna: Ethiopian coffee and the coffee ceremony",
          excerpt:
            "Buna means coffee in Amharic. Where coffee comes from, Ethiopia's traditional coffee ceremony, and how we serve buna: by the cup or in a pot.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-01",
          relatedSlug: "how-to-eat-injera",
          body: [
            {
              heading: "What does buna mean?",
              paragraphs: [
                "Buna means coffee in Amharic. But in Ethiopia coffee is not only a drink but a social occasion - something done together, slowly, not on the way out.",
                "As a Time Out Tel Aviv article describes, the word is also used for the gathering around the coffee: a sitting where family or community members make and drink coffee together, sometimes for hours.",
              ],
            },
            {
              heading: "Ethiopia and the origins of coffee",
              paragraphs: [
                "Research cited by NPR, led by coffee geneticist Sarada Krishnan, places the origin of coffee in Ethiopia and South Sudan, where the most diverse varieties grow. In her words, before coffee spread to Yemen and around the world, drinking it in Ethiopia was a communal event.",
                "The Guardian calls the Kafa region Ethiopia's coffee heartland, and notes that the region claims to be the birthplace of the Arabica bean. Food Republic also writes that Arabica coffee is native to Ethiopia and still grows wild there. Time Out adds that many believe the word coffee itself comes from the name Kafa.",
                "There is a legend too: a goat herder named Kaldi saw his goats grow lively after eating coffee berries, and tried them himself. Time Out and The Guardian both tell the story as a legend.",
              ],
            },
            {
              heading: "The Ethiopian coffee ceremony, step by step",
              paragraphs: [
                "The coffee ceremony is a tradition of the Ethiopian home. According to Time Out and The Cultural Atlas, it is usually led by the woman of the house, and the Cultural Atlas adds that the role is considered prestigious. In NPR's account, the neighbors are called in and frankincense is burned, and the Cultural Atlas also describes incense burning in the background. Food Republic describes a table scattered with fresh grass, to evoke the outdoors.",
                "The beans start out green, and they are roasted in front of the guests, as the Cultural Atlas describes: over an open fire, as in The Guardian's report from Kafa, or on a flat cast-iron griddle, as in NPR's account. According to Time Out, the roasted beans are passed around so everyone can smell the roast. Then the beans are ground by hand, with a mortar and pestle.",
                "The coffee is brewed in a jebena, a clay pot with a long, narrow neck. According to NPR the grounds are boiled in it, and according to The Guardian the coffee is ready when it boils and almost overflows.",
                "It is served in small cups. Food Republic describes it served with sugar, and The Guardian writes that across much of Ethiopia it is drunk heavily sweetened, though in Kafa most people prefer it unsweetened. There is something to snack on alongside: The Guardian mentions bread and kolo, roasted grains, and Time Out mentions popcorn. According to The Guardian the whole process lasts about an hour, and according to the Cultural Atlas at least an hour.",
              ],
            },
            {
              heading: "Three rounds",
              paragraphs: [
                "The coffee is poured three times from the same grounds, and each round is weaker than the last. According to NPR the first is dark and strong, the second is diluted with water and boiled again, and the third is closer to an infusion.",
                "Each round has a name. In Time Out the names are spelled arbol, tona and bereka, and in the Cultural Atlas they appear as abol, tonna and baraka.",
                "There is etiquette too. According to the Cultural Atlas, each round is poured for the eldest person first, and it is inappropriate to leave after the first round. According to The Guardian, it is considered rude not to offer three cups.",
                "Time Out sums it up: an invitation to the ceremony is a sign of friendship and respect, and guests are asked to slow down and take their time. According to the article, in Ethiopia hosting it is almost obligatory when guests arrive, at any hour. And in NPR's account, the owner of a coffeehouse in Washington says coffee is not only for drinking: the main part is the social side, where anything can be discussed.",
              ],
            },
            {
              heading: "Buna at Balinjera",
              paragraphs: [
                "To be clear: we do not hold a coffee ceremony. What we have is the buna itself, in two ways, as on the menu: a buna cup - Ethiopian coffee, or a jebena - a pot of buna for the table, for anyone who wants to sit with the coffee for a while or share it with others around the table.",
                "Alongside the coffee there is also shai, spiced tea, with or without ginger - a good option for anyone who prefers tea to coffee.",
                "The most natural moment to order is at the end of the meal. After a shared platter, coffee is what stretches the sitting out a little longer. In a Maariv article on Ethiopian cooking, too, black coffee is one of the ways a meal ends, alongside tea with honey or tej, a honey liquor.",
                "If you are coming as a group, the pot is the logical choice: it is made for sharing, just like the rest of the meal. We wrote more about the shared table in \"How people eat together at Balinjera\", and you will find us in Kerem HaTeimanim, near Carmel Market.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "Time Out Tel Aviv: Buna buna (Hebrew, 2019)",
              url: "https://timeout.co.il/בונה-בונה/",
            },
            {
              label: "NPR (via NHPR): East Africa is responsible for America's favorite morning brew (2022)",
              url: "https://www.nhpr.org/2022-03-08/east-africa-is-responsible-for-americas-favorite-morning-brew",
            },
            {
              label: "The Guardian (via Yahoo News): 'It's rude not to offer three cups' (2024)",
              url: "https://uk.news.yahoo.com/rude-not-offer-three-cups-040010556.html",
            },
            {
              label: "The Cultural Atlas: Ethiopian Culture - Etiquette (2025)",
              url: "https://theculturalatlas.org/articles/a8dd883c-565f-45b7-bed2-c9a44f7011ea",
            },
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
            {
              label: "Maariv: From Ethiopia with love, a taste of Ethiopian cooking for Sigd (Hebrew, 2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
          ],
        },
        {
          slug: "kerem-hateimanim-guide",
          title: "Kerem HaTeimanim and Carmel Market - where we are",
          excerpt:
            "The neighborhood Balinjera sits in is one of the more interesting corners of Tel Aviv. Some background on the area and how to build a visit around it.",
          publishedAt: "2026-08-25",
          modifiedAt: "2026-12-15",
          relatedSlug: "eat-together-balinjera",
          body: [
            {
              heading: "The neighborhood",
              paragraphs: [
                "Kerem HaTeimanim is an old neighborhood in the heart of Tel Aviv, right next to Carmel Market. Its streets are narrower than the surrounding area, and its character is different from the large boulevards nearby - relatively quiet, despite sitting right in the center.",
                "Over the years the area has become one of the most varied parts of the city for food, with kitchens from different traditions side by side. Balinjera sits exactly at that point, on the edge of the market.",
              ],
            },
            {
              heading: "Combining it with the market",
              paragraphs: [
                "Carmel Market is a short walk away, and the two pair well: walking the market is an intense experience of color, noise and smells, and an Ethiopian meal afterwards is a welcome change of pace - you sit down, the food arrives on one platter, and the rhythm slows.",
                "If you are planning your day, keep in mind that the market's hours and the restaurant's hours are not the same. It is worth checking our opening hours in advance, especially on Fridays.",
              ],
            },
            {
              heading: "For visitors from out of town",
              paragraphs: [
                "For anyone visiting Tel Aviv, this area works well as a stop: it is central, close to the beach, and lets you combine several things in one day without traveling.",
                "And if you are looking for something other than the usual Israeli menu, Ethiopian cooking is exactly the kind of break worth building in.",
              ],
            },
            {
              heading: "What the guides say about eating near Carmel Market",
              paragraphs: [
                "Travel and food guides keep coming back to the lanes between the market and Kerem HaTeimanim. Daniel Herszberg, who wrote a guide to six restaurants by Carmel Market and Kerem HaTeimanim for Travel Insighter in 2024, argues that many of Tel Aviv's best restaurants are hidden in its side streets. He describes a mix of cafes with outdoor tables and more tucked-away places, a Tel Aviv style of cooking built on sharing plates and fresh produce, and warns that at some places the menu changes from day to day.",
                "Time Out Israel, in its guide to under-the-radar ethnic eateries, looks at the other side of the scene: not celebrity chefs, but simple family-run restaurants that keep recipes from Jewish communities around the world, as they were handed down through the generations. Two of the seven places on its list are in Kerem HaTeimanim: Balinjera, the Ethiopian one, and Shimon, The King of Soups, a Yemenite restaurant in the quarter that, according to the guide, hugs the market. It is a good picture of the neighborhood: kitchens from different traditions, side by side.",
              ],
            },
            {
              heading: "Balinjera in the guides",
              paragraphs: [
                "In Travel Insighter, Balinjera is one of the six restaurants on the list. Herszberg, who says he has spent a lot of time in Ethiopia, notes that about 2.5% of Israel's population has Ethiopian Jewish heritage, which in his view makes Israel one of the best places in the world to try high-quality Ethiopian food. Of our injera, he writes that it takes him back to the flavors of the Ethiopian highlands, with an Israeli freshness.",
                "In 2022, ISRAEL21c published a list of ten recommended Ethiopian eateries in Israel, and Balinjera opens it. The piece places us between Kerem HaTeimanim and Carmel Market, and mentions, alongside traditional dishes such as Balinjera tibs, dishes with an Israeli influence, such as eggplant with Ethiopian tahini. Like the Delicious Israel blog in 2020, ISRAEL21c also notes that Ethiopian cooking has not yet entered the Israeli culinary mainstream.",
                "Delicious Israel describes Balinjera as a traditional, warm eatery on the quiet streets of Kerem HaTeimanim, next to Carmel Market, that makes Ethiopian food accessible to Hebrew and English speakers alike. According to the blog, most dishes are vegetarian and vegan, with a few meat options, and for a group it recommends the Balinjera Festival, the large platter for sharing. In Time Out Israel, Fanta says her mother's recipes are the basis of the menu, and that she wanted \"to be an ambassador, to open people's minds.\"",
                "If you are looking for a kosher restaurant near the market, the kashrut details are in our post on kosher food near Carmel Market, and the vegan side of the menu is in our post on vegan Ethiopian food near the market.",
              ],
            },
          ],
          relatedLink: { label: "Visit the events page", path: "/events" },
          sources: [
            {
              label: "Travel Insighter: 6 Best Restaurants by the Carmel Market and Kerem Hateimanim, Tel Aviv (2024)",
              url: "https://travelinsighter.com/best-restaurants-carmel-market-kerem-hateimanim-tel-aviv/",
            },
            {
              label: "Time Out Israel: An insider guide to Israel's under-the-radar ethnic eateries (2018)",
              url: "https://www.timeout.com/israel/restaurants/an-insider-guide-to-israels-under-the-radar-ethnic-eateries",
            },
            {
              label: "ISRAEL21c: Spice up your life - 10 best Ethiopian eateries in Israel (2022)",
              url: "https://archive.israel21c.org/spice-up-your-life-10-best-ethiopian-eateries-in-israel/",
            },
            {
              label: "Delicious Israel: Ethiopian Restaurants in Tel Aviv (2020)",
              url: "https://www.deliciousisrael.com/blog/2020/2/10/ethiopian-restaurants-in-tel-aviv-erp43",
            },
          ],
        },
        {
          slug: "sigd-ethiopian-jewish-holiday",
          title: "Sigd: the Ethiopian Jewish holiday and its date",
          excerpt:
            "Sigd, the Ethiopian Jewish holiday on the 29th of Cheshvan, 50 days after Yom Kippur: a fast, prayers on a mountaintop facing Jerusalem and a shared meal.",
          publishedAt: "2026-09-29",
          modifiedAt: "2026-12-01",
          relatedSlug: "ethiopian-jewish-beta-israel-food",
          body: [
            {
              heading: "What is Sigd?",
              paragraphs: [
                "Sigd is a holiday of the Beta Israel community, the Jews of Ethiopia. It falls on the 29th of Cheshvan, fifty days after Yom Kippur. The name comes from Ge'ez, the ancient liturgical language of Ethiopia, and means prostration. At its heart are the renewal of the covenant between the people and God, and the longing for Jerusalem that accompanied the community through many generations in Ethiopia.",
                "In 2008 the Knesset recognized Sigd as a national holiday of the State of Israel, and a central state ceremony has been held in Jerusalem ever since. In 2026 Sigd fell on Monday, November 9, and the holiday began the evening before.",
              ],
            },
            {
              heading: "How the holiday is marked",
              paragraphs: [
                "In Ethiopia, people fasted on Sigd, dressed in white and climbed the highest mountain nearby. On the mountain, the kessim, the community's spiritual leaders, read from the Orit - the holy scriptures of Beta Israel - and led prayers in which the longing to return to Jerusalem came back again and again.",
                "In Israel, the central prayer takes place at the Armon HaNatziv promenade in Jerusalem, from a point overlooking the Temple Mount. Members of the community come from all over the country, and what was once a distant longing has become a gathering in the city itself.",
              ],
            },
            {
              heading: "Breaking the fast: a shared meal",
              paragraphs: [
                "The Sigd fast ends at midday, followed by dancing and a festive meal. In Ethiopia the whole community traditionally shared one large meal; in Israel, each family holds its own.",
                "It is also the moment when Ethiopian-Jewish cooking speaks the language we know best: one table, fresh injera at the center and stews that everyone shares. At Balinjera, whose very name means eating together, that is the idea we live by all year, in Kerem HaTeimanim next to Carmel Market.",
              ],
            },
          ],
          relatedLink: { label: "Read our story", path: "/about" },
        },
        {
          slug: "ethiopian-jewish-beta-israel-food",
          title: "Ethiopian Jewish food: the Beta Israel kitchen",
          excerpt:
            "How Ethiopia's Jews ate: meat from the kessim's slaughter, mostly for feasts; dabo and doro wat for Shabbat; and what changed in Israel.",
          publishedAt: "2026-10-27",
          modifiedAt: "2026-12-01",
          relatedSlug: "abayudaya-menu-hidden-communities",
          body: [
            {
              heading: "Who are Beta Israel?",
              paragraphs: [
                "Beta Israel is the name of the Jewish community of Ethiopia. Its religious life was led by the kessim, the priests, who were the community's highest spiritual leadership. Its Torah is called, in their language, the Orit, and the community has a holiday of its own, Sigd, on the 29th of Cheshvan.",
                "At first glance the Beta Israel kitchen looks like the Ethiopian cooking everyone knows: injera, slow-cooked stews and warm spices. What sets it apart are the kashrut rules as the community kept them: who slaughters, when meat is eaten and what is cooked for Shabbat.",
              ],
            },
            {
              heading: "Meat, slaughter and the kessim",
              paragraphs: [
                "The community was strict about where meat came from. As Hanna Tamano told the Israeli daily Maariv, the community's elders are careful about the source of milk and meat, and buy meat only from slaughter by the kessim.",
                "Meat was not everyday food either. According to a review of the scholar Hagar Salamon's book on the place of meat in Beta Israel life, on festive occasions one cow would be slaughtered according to kosher practice. Meat belonged to the feast, not to the routine.",
              ],
            },
            {
              heading: "Shabbat: dabo and doro wat",
              paragraphs: [
                "Shabbat was the high point of the week, in the kitchen too. Dabo, a spiced, honey-flavored bread, was baked for Shabbat and holidays, and doro wat, a chicken stew with hard-boiled eggs, was a common sign of celebration at the Shabbat table.",
                "As in any Shabbat-observant home, the food is cooked ahead, before Shabbat begins. ASIF, the Culinary Institute of Israel, calls doro wat an Ethiopian Shabbat classic: chicken and eggs in a rich tomato sauce spiced with ginger and berbere.",
              ],
            },
            {
              heading: "What changed in Israel",
              paragraphs: [
                "Kitchen habits changed with the move to Israel. According to a review of Salamon's book, in Israel it has generally not been possible to carry on the communal slaughter practiced in Ethiopia.",
                "Ethiopian food itself took time to find its place in Israel. As late as 2015, Moment magazine wrote that although Beta Israel had lived in Israel for decades, Ethiopian food was just beginning to take off in the Israeli culinary scene.",
              ],
            },
            {
              heading: "From a mother's kitchen to Kerem HaTeimanim",
              paragraphs: [
                "Fanta, born in Ethiopia, went back to her mother's recipes and opened Balinjera: a kosher Ethiopian-Jewish kitchen in Kerem HaTeimanim, next to Carmel Market. It is certified kosher by the Rabanut Tel Aviv and runs as a meat restaurant, with no dairy products on the premises.",
                "On the menu you will find the dishes mentioned here: doro wat, dabo (a spiced Ethiopian bread) and fresh teff injera, alongside vegan and meat platters. And Sigd is a good reminder of the idea behind our name: open the table and eat together.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "Israel Ministry of Education, Pop portal: Ethiopian Jewry (Hebrew)",
              url: "https://pop.education.gov.il/tchumey_daat/moledet_hevra_ezrahut/yesodi/noseem_nilmadim/yehadut_ethiopia/",
            },
            {
              label: "Maariv: From Ethiopia with love, a taste of Ethiopian cooking for Sigd (Hebrew, 2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "Sephardic Horizons: Henry Schwarcz reviews Meat Matters by Hagar Salamon (2023)",
              url: "https://sephardichorizons.org/Volume14/Issue3-4/Schwarcz.html",
            },
            {
              label: "Moment Magazine: Talk of the Table - Ethiopian Food (2015)",
              url: "https://momentmag.com/talk-of-the-table-ethiopian-food/",
            },
            {
              label: "ASIF - Culinary Institute of Israel: Elazar Tamano's traditional doro wat",
              url: "https://asif.org/en/recipes/traditional-doro-wat-ethiopian-shabbat-chicken-stew/",
            },
          ],
        },
        {
          slug: "doro-wat-ethiopian-chicken-stew",
          title: "Doro wat: Ethiopia's festive chicken stew",
          excerpt:
            "Doro wat, Ethiopia's chicken stew with hard-boiled egg, onion and berbere: what's in it, why it is a feast and Shabbat dish, and how it is eaten.",
          publishedAt: "2026-10-27",
          modifiedAt: "2026-12-28",
          relatedSlug: "ethiopian-catering-events-tel-aviv",
          body: [
            {
              heading: "What is doro wat?",
              paragraphs: [
                "Doro wat is a festive Ethiopian dish: a thick, red, spicy chicken stew with hard-boiled eggs, served on injera. You will find it on our menu too. Doro means chicken in Amharic, and wat is the general name for a slow-cooked Ethiopian stew. The name is spelled in several ways, doro wat, doro wot and sometimes dorowat in one word, and they all mean the same stew.",
                "It is one of the best-known dishes of Ethiopian cooking. It is eaten by hand: you tear off a piece of injera and use it to scoop up the stew.",
              ],
            },
            {
              heading: "Onion, berbere and egg",
              paragraphs: [
                "The base of doro wat is onion, and plenty of it, cooked slowly until it reduces. In SBS's recipe the onion cooks for about an hour, until it has reduced by two-thirds. An NPR story on the Ethiopian Christmas meal describes simmering 9 pounds of chopped onion for every rooster.",
                "Saveur magazine joined a family in Addis Ababa as they got ready for Easter. The mother stood over the pot and stirred onions for an hour and a half, and only then added the next ingredient. Her son, a chef himself, summed it up: many people take doro wat for a chicken dish, when it is really an onion dish.",
                "The color and heat come from berbere, the Ethiopian chili-spice blend. The hard-boiled eggs go in last. SBS suggests scoring them first, so the flavor of the sauce gets inside.",
              ],
            },
            {
              heading: "The rooster, the feast and Shabbat",
              paragraphs: [
                "For Ethiopian Orthodox Christians, doro wat is the centerpiece of Christmas, on January 7, after a 40-day vegan fast. The rest of the year it is made with a hen, but for the holiday, according to NPR, it has to be a rooster, carved into exactly 12 pieces for the 12 disciples.",
                "It is the main dish at Easter too. According to Saveur, the cooking starts the evening before, and the stew is saved for the holiday lunch. The eggs have more than one reading: in Saveur the dozen eggs represent the apostles, while NPR mentions that some see them as a symbol of eternity.",
                "Among Beta Israel, the Jews of Ethiopia, this festive dish belongs to Shabbat. Moment magazine writes that weekday meals were often chickpea stews, and that on Shabbat, chicken in the pot often marked the celebration. ASIF, the Culinary Institute of Israel, also calls it a Shabbat classic. And according to Hadassah Magazine, when chef Beejhy Barhany was a small child in Tigray, Ethiopia, her mother used to cook doro wat to prepare for Shabbat.",
              ],
            },
            {
              heading: "How doro wat is served and eaten",
              paragraphs: [
                "Doro wat gets the place in the middle. At the Easter meal Saveur describes, a wide basket was lined with sheets of injera, the doro wat was set at the very center and the other stews were heaped around it. The family picked up the stew with their fingers, using torn injera instead of cutlery. In the Israeli daily Maariv, too, it appears as part of a whole table: lentil, potato and beet stews sit beside it on the same injera.",
                "There is an order to it as well. According to Food Republic, the tradition is to start with the sauce and the eggs, together with injera, and only then move on to the pieces of chicken.",
                "At Balinjera, doro wat is served as a chicken stew with egg, onion, garlic and spicy seasoning, with two vegan sides. Try it in the same order: sauce and egg first, chicken after. And if you have never eaten injera, have a look at our how-to-eat-injera guide, here on the blog, before you visit.",
              ],
            },
            {
              heading: "Doro wat in a kosher kitchen",
              paragraphs: [
                "Classic Ethiopian recipes cook doro wat with niter kibbeh, a spiced clarified butter. A kosher kitchen cannot cook chicken in butter, so kosher versions replace it, for example with oil. Elazar Tamano's Shabbat recipe at ASIF, for example, is built on olive oil.",
                "Balinjera is a meat restaurant certified by the Rabanut Tel Aviv, with no dairy products on the premises, so our doro wat is made without butter.",
              ],
            },
            {
              heading: "Doro wat or siga wat?",
              paragraphs: [
                "The two stews are close relatives, except that in siga wat the meat is beef. The practical difference on our menu is the heat: siga wat can be ordered spicy or mild, while doro wat comes spicy.",
                "If you come as a group, order a few stews and share them at the table.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "ASIF - Culinary Institute of Israel: Elazar Tamano's traditional doro wat",
              url: "https://asif.org/en/recipes/traditional-doro-wat-ethiopian-shabbat-chicken-stew/",
            },
            {
              label: "SBS Food: Ethiopian red chicken stew (doro wat)",
              url: "https://www.sbs.com.au/food/recipe/ethiopian-red-chicken-stew-doro-wat/lyek5gvu8",
            },
            {
              label: "NPR (via KBIA): A 40-Day Vegan Fast, Then, At Last, A January Christmas Feast (2015)",
              url: "https://www.kbia.org/2015-01-01/a-40-day-vegan-fast-then-at-last-a-january-christmas-feast",
            },
            {
              label: "Saveur: This Epic Meat Feast Is How Ethiopians Celebrate Easter (2019)",
              url: "https://www.saveur.com/meat-feast-ethiopian-easter/",
            },
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
            {
              label: "Hadassah Magazine: An Ethiopian 'Mouthful' From Beejhy Barhany (2025)",
              url: "https://www.hadassahmagazine.org/2025/02/20/an-ethiopian-mouthful-from-beejhy-barhany/",
            },
            {
              label: "Maariv: From Ethiopia with love, a taste of Ethiopian cooking for Sigd (Hebrew, 2020)",
              url: "https://www.maariv.co.il/food/food-recipes/Article-801520",
            },
            {
              label: "Moment Magazine: Talk of the Table - Ethiopian Food (2015)",
              url: "https://momentmag.com/talk-of-the-table-ethiopian-food/",
            },
          ],
        },
        {
          slug: "siga-wat-tibs-ethiopian-stew",
          title: "Siga wat vs tibs: Ethiopian stew or stir-fry",
          excerpt:
            "Siga wat is a slow-cooked Ethiopian beef stew; tibs is meat stir-fried in a pan. The difference, which is spicy, what siga firfir is, and what to order.",
          publishedAt: "2026-12-01",
          modifiedAt: "2026-12-28",
          relatedSlug: "ethiopian-coffee-buna",
          body: [
            {
              heading: "Siga wat, the Ethiopian beef stew",
              paragraphs: [
                "Siga is the Amharic word for meat, so an Ethiopian dish with siga in its name, such as siga wat, siga tibs or siga firfir, is a dish with meat. The name gives the dish away. According to the Kenyan newspaper Eastleigh Voice, which spells it Sega Wat, it simply means meat stew in Amharic, and it is a staple in Ethiopian homes. Where doro wat, which has its own post on this blog, is made with chicken, siga wat is made with beef.",
                "Wat is the family name for these stews. SBS Food, the food site of Australia's public broadcaster, describes wat as Ethiopia's national dish: a spicy stew made with beef, chicken, lamb or goat. What defines every wat is berbere, a hot red paste of herbs and spices that, according to SBS, always contains hot red (cayenne) pepper and fenugreek.",
                "In the home version of the traditional recipe Eastleigh Voice gives, it all starts with the onion: cooked dry until it softens, colors slightly and releases its moisture. Then comes niter kibbeh, a spiced butter, followed by garlic, ginger and berbere. The meat goes into the pot and soaks up the spices, then water is added, the pot is covered and the stew simmers over low heat for 45 minutes to an hour. The longer it cooks, the paper writes, the more tender and flavorful the meat becomes.",
                "In Ethiopia, siga wat also marks the big moments. According to Eastleigh Voice it is cooked for family gatherings, for holidays such as Meskel and Timkat, for weddings and other communal events, and it is served with injera. Rough Guides' guide to Ethiopia distinguishes two broad kinds of wat, which it spells wot: key wot, the hot red stew made with berbere, and alicha wot, the yellow, milder one, with no berbere.",
              ],
            },
            {
              heading: "Tibs, meat stir-fried in the pan",
              paragraphs: [
                "Tibs is a dish of high heat and little time. The food magazine Food Republic describes tibs as small slices or chunks of meat, beef or lamb, quick-fried in butter with onion and garlic. Rough Guides lists siga tibs, meat fried with peppers, among the very popular dishes in Ethiopia.",
                "The National, in Abu Dhabi, in a piece on dishes for Ethiopian New Year, describes tibs arriving at the table sizzling in a clay pot: meat pan-fried with coarse slices of onion and peppers. According to the article, you hear and smell it before it reaches you. The amount of spice and vegetables varies from home to home and from restaurant to restaurant, but the meat has to be the star.",
                "Tibs also has a social role. According to Food Republic, in Ethiopian tradition it is a celebration dish, served in honor of a special event or a special guest.",
              ],
            },
            {
              heading: "Stew or stir-fry: how siga wat and tibs differ",
              paragraphs: [
                "The first difference is time. In siga wat the meat cooks in a covered pot, in a sauce of onion and berbere, until it turns tender. In tibs, small pieces of meat meet a hot pan for a short time, together with onion and peppers.",
                "The serving is different too. A stew like siga wat is piled on the injera, as SBS describes, so the bread soaks up the sauce. Tibs, according to The National, comes to the table still sizzling in its clay pot.",
                "And so is the moment: according to Eastleigh Voice siga wat is a stew for family gatherings and holidays, and according to Food Republic tibs is a dish served in honor of a special guest. What about the heat at our place? Siga wat can be ordered spicy or mild, and tibs is stir-fried with hot pepper.",
              ],
            },
            {
              heading: "Firfir: a meal of torn injera",
              paragraphs: [
                "Firfir, also called fitfit, is injera torn into pieces and tossed with sauces or stews, as Food Republic describes it. According to Rough Guides, injera firfir, torn pieces of injera soaked in key wot, is a standard breakfast in Ethiopia.",
                "Balinjera's menu has three such dishes. Firfir: pieces of injera stir-fried with onion and berbere, a spicy Ethiopian seasoning. Siga firfir: pieces of injera with meat in red sauce, with three vegan sides. And injera firfir, which on our menu is a salad with small pieces of injera.",
                "For the other dishes, from shiro to doro wat, see the Ethiopian dishes glossary here on the blog.",
              ],
            },
            {
              heading: "Siga wat and tibs at Balinjera",
              paragraphs: [
                "On our menu, siga wat is a beef stew with onion, garlic and Ethiopian seasoning, spicy or mild, with two vegan sides. In the same part of the menu is doro wat, a chicken stew with egg, onion, garlic and hot spicy seasoning.",
                "Tibs comes for one or for two: meat cubes stir-fried in a pan with hot pepper and onion, with two vegetarian sides and a small salad. Meat dishes also appear in the shared platters, for example Meat Balinjera for two, where you choose two meats.",
                "Our dishes are built around fresh injera made from teff flour, in a kosher kitchen in Kerem HaTeimanim: certified by the Rabanut Tel Aviv (Regila level), a meat restaurant with no dairy on the premises. And after a spicy stew, a cup of buna, Ethiopian coffee, is a good way to end the meal.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "Eastleigh Voice: How to make Ethiopia's iconic beef stew Sega Wat at home (2025)",
              url: "https://eastleighvoice.co.ke/food/244121/how-to-make-ethiopias-iconic-beef-stew-sega-wat-at-home",
            },
            {
              label: "SBS Food: About Ethiopian food (2021)",
              url: "https://www.sbs.com.au/food/article/about-ethiopian-food/r3yc1w9cf",
            },
            {
              label: "The National: Eight must-try dishes for Ethiopian New Year in the UAE (2022)",
              url: "https://www.thenationalnews.com/lifestyle/food/2022/09/08/eight-must-try-dishes-for-ethiopian-new-year-in-the-uae",
            },
            {
              label: "Rough Guides: Food and drink in Ethiopia",
              url: "https://www.roughguides.com/destinations/africa/ethiopia/eating-and-drinking",
            },
            {
              label: "Food Republic: 14 Essential Ethiopian Dishes And Drinks (2024)",
              url: "https://www.foodrepublic.com/1291144/ethiopian-food-primer-10-essential-dishes-and-drinks/",
            },
          ],
        },
        {
          slug: "balinjera-tel-aviv-since-2015",
          title: "Ethiopian restaurant in Tel Aviv: Balinjera since 2015",
          excerpt:
            "From a 2015 report billing it Tel Aviv's first Ethiopian chef restaurant to delivery in 2020 and recent features: Balinjera's story, as the press told it.",
          publishedAt: "2026-12-15",
          modifiedAt: "2026-12-15",
          relatedSlug: "fanta-balinjera-story",
          body: [
            {
              heading: "2015: news of an Ethiopian chef restaurant",
              paragraphs: [
                "In October 2015, Time Out Tel Aviv reported that the city's first Ethiopian chef restaurant was about to open, before the end of the year. According to the article, the people behind it were Fanta, a lawyer, and the stand-up comedian Shmuel Beru, who had met more than a decade earlier on the set of a telenovela. Fanta said she had eaten at Ethiopian restaurants in Israel and around the world, and that she missed a refined Ethiopian restaurant, at the level of a chef restaurant.",
                "A Haaretz piece in English, reposted on the blog Ethiopia Today, filled in more of the picture. The set was for what was meant to be the first Israeli-Ethiopian soap opera. The show never got off the ground, but three of the people involved stayed friends: Fanta, Shmuel Beru and Dawid Barhani, then a struggling actor, who later, with his partners' encouragement, trained at the Tadmor culinary school and worked with well-known chefs, among them Rafi Cohen of Raphael restaurant. According to the piece, after a home-cooked meal at Barhani's mother's, they decided to open a restaurant based on her cooking.",
                "The direction was set early, too. According to Haaretz, the aim was to win over people who found Ethiopian food unfamiliar or too spicy: unlike most Ethiopian restaurants, starters and desserts were planned, and the heat could be adjusted in every dish.",
              ],
            },
            {
              heading: "\"Ba li injera\": where the name comes from",
              paragraphs: [
                "The name Balinjera works on two levels. According to Haaretz, in Amharic it is the word for eating buddies, and in Hebrew it sounds like \"ba li injera\", \"I feel like injera\" - a play on the teff-flour flatbread at the center of every Ethiopian meal.",
                "In 2015 Time Out linked the name to the Ethiopian custom of eating together and feeding one another, which the article called companionship. Diners, it wrote, sit on ordinary chairs but are encouraged to use as little cutlery as possible. That is the idea we wrote about in our post on how people eat together at Balinjera: one platter in the middle of the table, and everyone around it.",
              ],
            },
            {
              heading: "The corner of Malan and HaKovshim in Kerem HaTeimanim",
              paragraphs: [
                "The spot they chose was Kerem HaTeimanim, the Yemenite Quarter. According to Time Out, the restaurant was planned on the edge of the neighborhood, at the corner of Malan and HaKovshim streets, with glass windows onto the street to draw in passersby. According to Haaretz, the neighborhood was chosen for its many ethnic restaurants.",
                "By November 2015, Mako reported that the restaurant was open for previews and that the official opening was planned for the end of the month. The design, according to the article, was simple and traditional, in keeping with the unpretentious character of the neighborhood, and the food was based on the recipes of chef Dawid Barhani's mother, with modern touches.",
                "Ten years on, the address has not changed: both Time Out's 2021 list and Ynet's 2025 feature place Balinjera at 4 Malan Street. Anyone who wants to get to know the neighborhood itself, its lanes and its closeness to Carmel Market, will find the details in our Kerem HaTeimanim guide.",
              ],
            },
            {
              heading: "2020: delivery during the pandemic",
              paragraphs: [
                "In April 2020, during the coronavirus period, Yedioth Ahronoth reported on a special delivery service Balinjera had launched for Tel Aviv, Ramat Gan and Givatayim. The delivery menu, according to the article, included starters, vegetarian and vegan dishes and meat dishes, many of them served on injera made from teff flour.",
                "Among the dishes the article singled out: a vegan platter for two with seven sides of legumes and cooked vegetables, siga firfir - pieces of injera with meat in red sauce and three sides - and eggplant in organic Ethiopian tahini with Ethiopian salsa. Today, delivery is available through Wolt.",
              ],
            },
            {
              heading: "From Time Out to Ynet: Balinjera in recent coverage",
              paragraphs: [
                "In November 2021, on the day of the Sigd holiday, Time Out Tel Aviv published a list of five Ethiopian restaurants worth visiting in the city, and Balinjera opened it. The article described traditional Ethiopian cooking and injera made the classic way, from fermented teff that gives it its sour taste, with sides of lentils, wheat salad and legumes. We wrote about the holiday itself in our post on Sigd.",
                "In October 2025, Balinjera opened a Ynet feature on five Ethiopian restaurants run by women, from Ashkelon to Netanya. According to the article, Fanta opened the restaurant about a decade earlier, and the most popular dish is the vegan platter for two - the same platter Yedioth Ahronoth had highlighted in its 2020 piece on delivery.",
                "Ten years after that first report, much has stayed the same: the same corner of Kerem HaTeimanim, the same name that invites people to eat together, and fresh injera at the center of the table with stews around it. Kashrut: Tel Aviv Rabbinate, regular kashrut, meat restaurant with no dairy.",
              ],
            },
          ],
          relatedLink: { label: "Read our story", path: "/about" },
          sources: [
            {
              label: "Time Out Tel Aviv: First Ethiopian chef restaurant to open in Tel Aviv (Hebrew, 2015)",
              url: "https://timeout.co.il/מחאו-טף-מסעדת-שף-אתיופית-ראשונה-תיפתח-ב/",
            },
            {
              label: "Haaretz (via Ethiopia Today): From the Soap Opera Set to Tel Aviv's First Ethiopian Chef Restaurant (2015)",
              url: "https://ethiopian-today.blogspot.com/2015/11/from-soap-opera-set-to-tel-avivs-first.html",
            },
            {
              label: "Mako: Balinjera, a new Ethiopian restaurant in Kerem HaTeimanim, Tel Aviv (Hebrew, 2015)",
              url: "https://www.mako.co.il/food-restaurants/restaurant-news/Article-0df08e2a407e051006.htm",
            },
            {
              label: "Yedioth Ahronoth: Balinjera restaurant, Tel Aviv - authentic Ethiopian flavors (Hebrew, 2020)",
              url: "https://www.yediot.co.il/articles/0,7340,L-5720002,00.html",
            },
            {
              label: "Time Out Tel Aviv: For Sigd, 5 Ethiopian restaurants to visit in the city (Hebrew, 2021)",
              url: "https://timeout.co.il/%D7%9E%D7%A1%D7%A2%D7%93%D7%95%D7%AA-%D7%90%D7%AA%D7%99%D7%95%D7%A4%D7%99%D7%95%D7%AA-%D7%A8%D7%A9%D7%99%D7%9E%D7%94/",
            },
            {
              label: "Ynet: Not as spicy as you thought - Ethiopian restaurants (Hebrew, 2025)",
              url: "https://www.ynet.co.il/food/article/yokra14511013",
            },
          ],
        },
        {
          slug: "fanta-balinjera-story",
          title: "Ethiopian-Israeli restaurant in Tel Aviv: Fanta's story",
          excerpt:
            "How a lawyer turned her mother's recipes into an Ethiopian restaurant in Kerem HaTeimanim: Fanta's story as told by the press, from her roots to the table.",
          publishedAt: "2026-12-15",
          modifiedAt: "2026-12-15",
          relatedSlug: "sigd-ethiopian-jewish-holiday",
          body: [
            {
              heading: "From lawyer to restaurateur",
              paragraphs: [
                "On our About page we tell, in a few lines, how Fanta, who was born in Ethiopia, left the law and went back to the kitchen she grew up in. Since Balinjera opened in 2015, the press has told that story too, each outlet from its own angle, and together those articles fill in the picture.",
                "In 2018 the food magazine TASTE described her as a lawyer turned restaurateur. Seven years later, Adeena Sussman wrote in Hadassah Magazine that Fanta had worked as a lawyer, and that about a decade earlier she had moved into food because she wanted to help promote Ethiopian culture.",
                "In a 2025 piece by Amir Kaminer on Ynetnews, the English-language site of Ynet, about five Ethiopian-Israeli women restaurateurs, Fanta recalls that her parents did not understand the move. To them she was giving up a degree, a suit and everything that signals success. She, after years focused on her career, was looking for something with meaning.",
              ],
            },
            {
              heading: "Her mother's recipes",
              paragraphs: [
                "Fanta came to Israel at the age of eight, in Operation Moses. According to Ynetnews, as the child of new immigrants she mostly wanted to be Israeli, and felt cut off from where she came from. Only later did she start asking her mother questions, and through them she found her way back to her roots.",
                "Her mother's kitchen is where Balinjera starts. Fanta told Time Out Israel that her mother's recipes are the basis of the menu, and that she adds her own signature spice blend to every dish. On Ynetnews she remembers that in her mother's kitchen everything was hot enough to make you sweat, and says some dishes are still made exactly the way her mother taught her.",
                "In an interview with Ynet at the \"Olim Mikol Halev\" conference, she described it as a dream: to go back, as an Israeli, and live the home the way it was lived then. For the wider background, see our post on the food of Beta Israel, the Ethiopian Jewish community.",
              ],
            },
            {
              heading: "Eating together, keeping the story",
              paragraphs: [
                "For Fanta, food is a way of telling history. In the same Ynet interview she said food is one of the best ways to reveal a culture and preserve it, and that a dish with a story takes you back to an old memory. Food, she added, builds tolerance and brings people back together.",
                "She brings that idea to the table. According to Ynetnews, at the events she hosts she talks about communal eating and about keeping cultural traditions alive, and calls for tolerance and patience as a way to break down stereotypes about Ethiopian food and culture.",
                "In Hadassah Magazine she went further: the restaurant, she said, is about more than food. It is tied to thousands of years of longing for the Land of Israel, and to the wish to keep that story for future generations. The shared platter is part of the same story, and we wrote about what one platter in the middle of the table means in our post on eating together at Balinjera.",
              ],
            },
            {
              heading: "A cuisine that is healthy at its core",
              paragraphs: [
                "The idea that Ethiopian cooking is healthy comes up in almost every article. \"Our kitchens give you good, healthy food,\" Fanta told TASTE, and, according to the magazine, she linked the growing number of Ethiopian restaurants in Tel Aviv partly to rising interest in vegetarian eating.",
                "In her Ynet interview she explained that the cuisine is healthy at its foundation. It is built mostly on legumes and root vegetables, and its color comes from the spices: turmeric, ginger, cardamom and clove, which she describes as complementing one another.",
                "In the 2025 Ynetnews piece she described it as a rich cuisine, with no sugar and no processed ingredients, built on legumes, root vegetables and meat. The base of every meal is injera made from teff flour, which we cover in depth in our post on injera.",
              ],
            },
            {
              heading: "A table for everyone who walks in",
              paragraphs: [
                "The location was a choice. Fanta told TASTE that opening in Kerem HaTeimanim, a neighborhood where people come from all over the world, was deliberate: she wanted people to know about her community and its culture. According to the article, by 2018 most of the regulars were not Ethiopian. To meet Israeli tastes, the menu added starters and desserts, which are not part of a traditional Ethiopian meal, and together with chef Dawid Barhani she toned down the heat.",
                "On Ynetnews she says she opened the place to introduce Israelis and tourists not only to Ethiopian food but to a beautiful culture that is fading. The biggest myth, in her view, is that Ethiopian food is all sour, an impression left on people who taste injera on its own. \"I never let customers eat injera without the stews,\" she says. And the most popular dish, according to the article, is the vegan platter for two, which non-vegans love too.",
                "In Hadassah Magazine, Sussman described a vegetarian tasting platter served to her on a large round of injera, and noted that everything is made fresh each day. That is still the heart of Balinjera: one platter, fresh injera and an open table in Kerem HaTeimanim, next to Carmel Market.",
              ],
            },
          ],
          relatedLink: { label: "More about Balinjera", path: "/about" },
          sources: [
            {
              label: "TASTE: Bless the Dabo (2018)",
              url: "https://tastecooking.com/bless-the-dabo/",
            },
            {
              label: "Hadassah Magazine: Israel's Ethiopian Culinary Luminaries (2025)",
              url: "https://www.hadassahmagazine.org/2025/02/20/israels-ethiopian-culinary-luminaries/",
            },
            {
              label: "Ynet: Aliyah in a range of flavors - longing, food and food culture (Hebrew)",
              url: "https://www.ynet.co.il/food/foodnews/article/sy11ebcwsk",
            },
            {
              label: "Ynetnews: The Ethiopian-Israeli restaurants that surprised us (2025)",
              url: "https://www.ynetnews.com/food/article/hkyzloj1bg",
            },
            {
              label: "Time Out Israel: An insider guide to Israel's under-the-radar ethnic eateries (2018)",
              url: "https://www.timeout.com/israel/restaurants/an-insider-guide-to-israels-under-the-radar-ethnic-eateries",
            },
          ],
        },
        {
          slug: "abayudaya-menu-hidden-communities",
          title: "Abayudaya food: a Ugandan Jewish menu in Tel Aviv",
          excerpt:
            "The Abayudaya are the Jews of eastern Uganda. What we served for ANU Museum's Hidden Communities week in July 2026, and how their food meets Beta Israel's.",
          publishedAt: "2026-12-15",
          modifiedAt: "2026-12-15",
          relatedSlug: "doro-wat-ethiopian-chicken-stew",
          body: [
            {
              heading: "Who are the Abayudaya, the Jews of Uganda?",
              paragraphs: [
                "Abayudaya is the name of the Jewish community of eastern Uganda, around the town of Mbale. According to the Jewish Museum London, which showed an exhibition of photographs of the community, it was founded around 1917 by Semei Kakungulu, a military leader who had helped the British bring Uganda under their rule, fell out with them, devoted himself to the Hebrew Bible and turned to Judaism. From 1919 he called himself a Jew, and in 1922 he wrote a book setting out rules for the community. When he died, in 1928, it numbered about 2,000 people.",
                "Hard years followed. According to the London museum, after Idi Amin took power in 1971 Judaism was outlawed in Uganda and synagogues were destroyed. For eight years the community marked the holidays in secret, in the bush and in caves, and the Katz Center for Advanced Judaic Studies at the University of Pennsylvania also recalls the cave synagogue of those years. After Amin fell, in 1979, a new synagogue was built at Namutumba.",
                "How many are there today? Every source gives a different figure. The London museum wrote in 2019 of about 1,000 people in six villages around Mbale, JNS estimates 2,000 to 3,000 Jews in eastern Uganda, and the Katz Center speaks of more than 7,000 members. In Israel, according to JNS, the Interior Ministry generally classifies them as an emerging Jewish community.",
              ],
            },
            {
              heading: "ANU Museum's Hidden Communities week",
              paragraphs: [
                "In July 2026, ANU - Museum of the Jewish People in Tel Aviv, through FOODISH, its culinary wing, held a Hidden Communities week. According to Time Out Tel Aviv, from July 26 to 31 restaurants served tasting meals from the kitchens of small, little-known Jewish communities, and the week closed with a panel at the museum with community members, researchers and food professionals.",
                "The idea grew out of a museum lecture series on communities that had stayed under the historical radar. Li Gill, director of FOODISH Israel, described the week to JNS as part two of that series. According to The Jewish Star, the team collected both precise recipes and others kept mainly in community members' memory, Shabbat dishes above all. And according to Time Out, each community was paired with a restaurant of the same genre and, where possible, from the same part of the world.",
                "The list included the Bnei Menashe from the India-Myanmar border, the Kaifeng Jews of China, the Subbotnikim from Russia, the Jews of San Nicandro in Italy, the Bnei Moshe of Peru and the Amazonos of Brazil. The Abayudaya of Uganda were served at Balinjera, which Time Out described as an Ethiopian restaurant.",
              ],
            },
            {
              heading: "What we served: the Abayudaya menu",
              paragraphs: [
                "According to JNS, Abayudaya cooking is vegetarian and centered on root vegetables. Fanta, who founded Balinjera, built a special menu around it for the week: three dishes in which her Ethiopian cooking meets the traditions of Uganda's Jews.",
                "Shiro Abayudaya: the house shiro, our stew of ground legumes, alongside a tomato, carrot, green pepper and ginger stew in the Abayudaya style. The African Harvest Bowl, the dish Time Out chose to mention: rice, beans, dinch alicha (alicha is the yellow, milder stew, with no berbere), gomen and a chopped tomato salad. And finally, teff mini-pancakes with an Abayudaya charoset of bananas, apples, roasted peanuts, wine and spices.",
                "According to The Jewish Star, some of the ingredients were new to Fanta, so she went to African markets and talked with people from Uganda. She described the resulting dishes there as \"a dialogue between this new culinary world and my own.\"",
              ],
            },
            {
              heading: "From Beta Israel to the Abayudaya",
              paragraphs: [
                "Fanta grew up with the cooking of Beta Israel, the Jews of Ethiopia. When she read about Abayudaya cooking, she told JNS, she \"felt right at home.\" According to The Jewish Star, what reminded her of her own heritage was the simplicity of this cooking and its connection to the land.",
                "The two communities have very different histories. Beta Israel lived in Ethiopia for many generations, led by the kessim, with a Torah of its own, the Orit, and a holiday of its own, Sigd, which we cover in our post on the Sigd holiday. The Abayudaya were founded only about a century ago, out of their founder's devotion to the Hebrew Bible. Still, these are two Jewish communities in Africa, and in both the food rests on what grows around them: Uganda's root vegetables, Ethiopia's teff.",
                "There is a common thread on the plate too. Abayudaya cooking, as noted, is vegetarian. And in the Beta Israel kitchen, as we wrote in our post on Ethiopian Jewish food, meat was not everyday food but kept for feasts. In both kitchens, the ordinary meal was not built around meat.",
              ],
            },
            {
              heading: "What Balinjera serves the rest of the year",
              paragraphs: [
                "The Abayudaya menu was created especially for the Hidden Communities week, but its foundations are familiar from our regular menu: Balinjera shiro, injera with shiro and fresh hot pepper, and vegan platters with sides of legumes and cooked vegetables, all on fresh injera made from teff flour. We cover the vegan side of the menu in more detail in our post on vegan Ethiopian food near Carmel Market.",
                "Balinjera is in Kerem HaTeimanim, next to Carmel Market. Kashrut: Tel Aviv Rabbinate, regular kashrut, meat restaurant with no dairy. And for one week in the summer of 2026, it was also where the cooking of Beta Israel met the cooking of Uganda's Jews.",
              ],
            },
          ],
          relatedLink: { label: "See the full menu", path: "/menu" },
          sources: [
            {
              label: "JNS: Hidden communities share their Jewish heritage through food (2026)",
              url: "https://www.jns.org/feature/hidden-communities-share-their-jewish-heritage-through-food",
            },
            {
              label: "The Jewish Star: Hidden communities share heritage through food (2026)",
              url: "https://www.thejewishstar.com/stories/hidden-communities-share-heritage-through-food,26642",
            },
            {
              label: "Time Out Tel Aviv: Hidden Communities Week, heritage dishes you have never tasted (Hebrew, 2026)",
              url: "https://timeout.co.il/%D7%A9%D7%91%D7%95%D7%A2-%D7%A7%D7%94%D7%99%D7%9C%D7%95%D7%AA-%D7%A0%D7%A1%D7%AA%D7%A8%D7%95%D7%AA/",
            },
            {
              label: "Jewish Museum London: The Abayudaya - The Jews of Uganda (2019)",
              url: "https://jewishmuseum.org.uk/?p=7702",
            },
            {
              label: "Katz Center for Advanced Judaic Studies, University of Pennsylvania: The Abayudaya Jewish Communities of Uganda (2025)",
              url: "https://katz.sas.upenn.edu/node/7772",
            },
          ],
        },
      ],
    },
    accessibilityPage: {
      eyebrow: "Accessibility Statement",
      title: "Accessibility",
      body: "Balinjera and Sitekept believe that the internet should be available and accessible to everyone, regardless of circumstances or ability.",
      actionLabel: "Read the statement",
      wcagHref: "https://www.isoc.org.il/files/w3c-wai/guidelines.html",
      wcagLabel: "WCAG 2.0 recommendations for accessible web content",
      intro: [
        "We believe that the internet should be available and accessible to everyone, regardless of circumstances or ability. To support this, we strive to follow the Web Content Accessibility Guidelines at AA level as closely as possible. Following these guidelines helps us make the site accessible to a broad audience, including people who are blind, people with motor disabilities, low vision, epilepsy, color blindness, cognitive disabilities and more.",
        "The Balinjera Restaurant website was developed and is maintained by Sitekept with the intention of being suitable for every user, in line with the Israeli Equal Rights for Persons with Disabilities regulations for service accessibility from 2013 and the recommendations for accessible web content.",
      ],
      sections: [
        {
          title: "Accessibility Adjustments On The Site",
          paragraphs: [
            "The site is written semantically, with standard HTML tags and a clear content hierarchy. ARIA attributes are also used where needed, so users who rely on screen readers can read, understand and use the site's functions.",
          ],
          list: [
            "Meaningful images include ALT text that provides clear and simple information about the image content, while decorative elements are hidden from screen readers where appropriate.",
            "We aim to support popular screen readers, including JAWS and NVDA.",
            "The site supports keyboard navigation, including moving between links and controls with Tab and Shift + Tab, and activating links and buttons with Enter or Space according to the element type.",
            "The keyboard focus indicator is clear and prominent.",
            "Links are emphasized with color, text weight or underline where needed.",
            "Text contrast on the site was chosen to make reading easier for users with visual impairments.",
            "No audio plays automatically on this site.",
            "When video content is available on the site, we aim to provide accompanying text explanations for people who are hard of hearing.",
          ],
        },
        {
          title: "Browser Compatibility And Technology Support",
          paragraphs: [
            "We aim to support a broad range of browsers and assistive technologies wherever possible, so site users can choose the tools that work best for them with as few limitations as possible.",
            "The site is intended to work in common browsers, including Google Chrome, Mozilla Firefox, Apple Safari, Opera and Microsoft Edge, as well as common screen readers such as JAWS and NVDA on Windows and Mac.",
          ],
        },
        {
          title: "Physical Accessibility",
          paragraphs: ["Sitekept's offices do not receive visitors."],
        },
        {
          title: "Comments, Requests And Feedback",
          paragraphs: [
            "Despite the many efforts we have made to allow everyone to use the site comfortably, some pages or sections may still not be fully accessible, may be in the process of being made accessible, or may lack an appropriate technological solution.",
            "If you found an issue, if you have difficulty using any part of the site or if you have ideas for improvement, we would be glad to hear from you.",
          ],
        },
      ],
      contactLabel: "For accessibility inquiries:",
      emailLabel: "Email",
      phoneLabel: "Phone",
      updated: "Last updated: 17/06/2026",
    },
  },
} as const;

export function getBlogPostSlugs(): string[] {
  return balinjeraCopy.he.blogPage.posts.map((post) => post.slug);
}

export function getBlogPost(
  lang: BalinjeraLang,
  slug: string
): BalinjeraBlogPost | undefined {
  return balinjeraCopy[lang].blogPage.posts.find((post) => post.slug === slug);
}

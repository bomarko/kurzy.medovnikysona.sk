// =============================================================================
//  NASTAVENIA WEBU (ALL PLACEHOLDERS LIVE HERE)
// =============================================================================
//  Everything you still need to fill in is in this one file.
//  Values written in CAPITALS_WITH_UNDERSCORES are placeholders. The build
//  prints a warning for every placeholder that is still left.
//
//  After editing, run `npm run build` (or just push to Git, Cloudflare Pages
//  rebuilds automatically).
// =============================================================================

export default {
  // ---------------------------------------------------------------------------
  //  Site-wide settings
  // ---------------------------------------------------------------------------
  site: {
    // Public address of this site, no trailing slash. Used for Open Graph,
    // canonical URLs and the sitemap. Keep as is unless the domain changes.
    baseUrl: 'https://kurzy.medovnikysona.sk',

    // Contact email shown in the footer (the main site uses info@medovnikysona.sk).
    email: 'info@medovnikysona.sk',

    // Full profile URLs, e.g. https://www.instagram.com/medovnikysona/
    instagramUrl: 'https://www.instagram.com/medovnikysona/',
    facebookUrl: 'https://www.facebook.com/medovnikysona',

    // Legal pages (generated from content/legal/, filled with the seller data below).
    termsUrl: '/obchodne-podmienky/', // Obchodné podmienky
    privacyUrl: '/ochrana-osobnych-udajov/', // Ochrana osobných údajov

    // Main site.
    mainSiteUrl: 'https://medovnikysona.sk',
  },

  // ---------------------------------------------------------------------------
  //  Seller (predávajúci) for the legal pages. Name, business name and IČO are
  //  taken from medovnikysona.sk/kontakt: please confirm them.
  // ---------------------------------------------------------------------------
  seller: {
    name: 'Soňa Višňovská', // full name of the sole trader
    businessName: 'SOVI ART', // obchodné meno, if any (else null)
    ico: '54267226',
    address: 'SELLER_ADDRESS', // miesto podnikania, e.g. "Hlavná 1, 038 01 Malý Čepčín"
    // Trade register entry, e.g. "Okresný úrad Martin, číslo živnostenského registra 550-12345"
    register: 'SELLER_TRADE_REGISTER',
    // DIČ (always) and IČ DPH (only if a VAT payer, else null)
    dic: 'SELLER_DIC',
    icDph: null,
    phone: 'SELLER_PHONE', // the main site lists +421 949 251 166
    // Slovenská obchodná inšpekcia: the regional inspectorate for the seller's address,
    // e.g. "Inšpektorát SOI pre Žilinský kraj, Predmestská 71, P. O. Box B-89, 011 79 Žilina"
    soiInspectorate: 'SOI_INSPECTORATE',
    // Payment methods offered in the systeme.io checkout, e.g. "platobnou kartou (Stripe)"
    paymentMethods: 'PAYMENT_METHODS',
  },

  // ---------------------------------------------------------------------------
  //  Per-course settings, keyed by the course folder name (= URL slug) in
  //  content/courses/<slug>/. Every course needs a block here.
  // ---------------------------------------------------------------------------
  courses: {
    'vianocne-medovniky': {
      // systeme.io checkout page for this course (the "Kúpiť kurz" buttons).
      checkoutUrl: 'SYSTEME_CHECKOUT_URL_KURZ01',

      // Price in euros as a number, e.g. 49 or 39.90. Shown as "49 €" / "39,90 €".
      priceEur: 80,

      // Optional original price to show crossed out during a sale, e.g. 59.
      // Leave as null for no sale.
      priceBeforeEur: null,

      // Teaser video. provider: 'youtube' or 'vimeo'.
      // videoId: for https://www.youtube.com/watch?v=AbC123 or https://youtube.com/shorts/AbC123
      // the ID is "AbC123", for https://vimeo.com/123456789 it is "123456789".
      // vertical: true for upright videos (YouTube Shorts, Reels), false for widescreen.
      video: { provider: 'youtube', videoId: 'Z240_Xp-F_Q', vertical: true },

      // Total length of the course videos as shown on the page, e.g. "2 hodiny 10 minút".
      length: '1 hodina 37 minút',
    },
  },
};

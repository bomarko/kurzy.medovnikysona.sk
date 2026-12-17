// =============================================================================
//  NASTAVENIA WEBU (ALL PLACEHOLDERS LIVE HERE)
// =============================================================================
//  Everything you still need to fill in is in this one file.
//  Values written in CAPITALS_WITH_UNDERSCORES are placeholders. The build
//  prints a warning for every placeholder that is still left.
//
//  After editing, run `npm run build` (or just push to GitHub, the site
//  deploys automatically).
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
    withdrawalFormUrl: '/formular-na-odstupenie/', // vzorový formulár (príloha OP)
    withdrawalOnlineUrl: '/odstupit-od-zmluvy/', // online funkcia "Odstúpiť od zmluvy tu"

    // Main site.
    mainSiteUrl: 'https://medovnikysona.sk',
  },

  // ---------------------------------------------------------------------------
  //  Seller (predávajúca) for the footer, the legal pages and the withdrawal
  //  form. Placeholders stay visible on the site until they are filled in.
  // ---------------------------------------------------------------------------
  seller: {
    // Obchodné meno exactly as in the živnostenský register (the hyphen is part of it)
    tradeName: 'Soňa Višňovská - SOVI ART',
    ico: '54267226',
    address: 'Malý Čepčín 89, 038 45 Malý Čepčín', // miesto podnikania
    dic: '1046418582',
    icDph: null, // IČ DPH only if she becomes a VAT payer, else null
    // Živnostenský register: the Okresný úrad (just the town, e.g. "Martin") and the number
    registerOffice: 'Martin',
    registerNumber: '550-32601',
    // No phone number: email (site.email) is the only contact.
    // Slovenská obchodná inšpekcia for the region of the place of business (see soi.sk),
    // e.g. soiRegion "Žilinský kraj", soiAddress "Predmestská 71, P. O. Box B-89, 011 79 Žilina"
    // Verified on https://www.soi.sk/kontakt on 3 December 2026
    soiRegion: 'Žilinský kraj',
    soiAddress: 'Predmestská 71, P. O. BOX B-89, 011 79 Žilina 1',
    // Date the terms and the privacy policy take effect (the launch day)
    legalEffectiveDate: '5. decembra 2026',
  },

  // ---------------------------------------------------------------------------
  //  Per-course settings, keyed by the course folder name (= URL slug) in
  //  content/courses/<slug>/. Every course needs a block here.
  // ---------------------------------------------------------------------------
  courses: {
    'vianocne-medovniky': {
      // systeme.io order page for this course (the "Kúpiť kurz" buttons).
      // Works once the systeme.io funnel is published.
      checkoutUrl: 'https://kurz.medovnikysona.sk/vianocne-medovniky',

      // Price in euros as a number, e.g. 49 or 39.90. Shown as "49 €" / "39,90 €".
      priceEur: 60,

      // Optional original price to show crossed out during a sale, e.g. 59.
      // Leave as null for no sale.
      priceBeforeEur: null,

      // Teaser video. provider: 'youtube' or 'vimeo'.
      // videoId: for https://www.youtube.com/watch?v=AbC123 or https://youtube.com/shorts/AbC123
      // the ID is "AbC123", for https://vimeo.com/123456789 it is "123456789".
      // vertical: true for upright videos (YouTube Shorts, Reels), false for widescreen.
      video: { provider: 'youtube', videoId: 'Z240_Xp-F_Q', vertical: true },

      // Course length as shown on the course page and the homepage card.
      length: '12 video lekcií, spolu 1\u00a0h\u00a037\u00a0min', // \u00a0 = non-breaking space
    },

    'vitraz-na-medovniku': {
      checkoutUrl: 'https://kurz.medovnikysona.sk/vitraz-na-medovniku',
      priceEur: 75,
      priceBeforeEur: null,
      // provider 'file': self-hosted MP4 in content/courses/vitraz-na-medovniku/media/ (no YouTube needed).
      video: { provider: 'file', file: 'ukazka.mp4', vertical: true },
      length: '16 video lekcií, spolu 2\u00a0h\u00a043\u00a0min',
    },
  },
};

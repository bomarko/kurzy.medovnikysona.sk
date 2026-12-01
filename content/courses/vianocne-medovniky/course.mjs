// Course #1. The folder name ("vianocne-medovniky") is the URL:
// https://kurzy.medovnikysona.sk/vianocne-medovniky/
//
// Price, checkout link, video and length are NOT here: they are in config.mjs.
// You can use these tokens in any text below, they are filled in from config.mjs:
//   {{price}}  {{length}}  {{email}}
//
// Images refer to files in ./images/ named "<name>-<width>.webp".
// Lines marked "TEMP IMAGE" use photos from medovnikysona.sk and should be
// replaced with photos from this course.

export default {
  // Lower numbers are listed first on the homepage.
  order: 1,
  // Set to true to hide the course from the site while you prepare it.
  draft: false,

  title: 'Vianočné medovníky: základný kurz zdobenia',
  // Short title for the sticky buy bar on phones.
  shortTitle: 'Vianočné medovníky',
  // One line for the course card on the homepage.
  cardText: 'Od prvej polevy až po hotovú vianočnú sadu, aj pre úplných začiatočníkov.',
  // One-sentence promise under the title.
  promise:
    'Krok za krokom vás naučím nazdobiť krásnu vianočnú sadu medovníkov, aj keď ste ešte nikdy nezdobili.',

  seo: {
    title: 'Vianočné medovníky: online kurz zdobenia pre začiatočníkov | Medovníky Soňa',
    description:
      'Naučte sa zdobiť vianočné medovníky doma so Soňou. Bielková poleva, tenké linky, mriežky, vylievanie plôch a hotová vianočná sada. Doživotný online prístup.',
  },

  images: {
    hero: 'hero', // TEMP IMAGE: replace with a wide photo of the finished Christmas set
    heroAlt: 'Vajíčka, múka a med na drevenej doske v kuchyni',
    card: 'card', // TEMP IMAGE: replace with a photo of the finished set (4:3)
    cardAlt: 'Červeno biele vianočné medovníky zdobené vločkami',
    og: 'og.jpg', // TEMP IMAGE: 1200 x 630 px JPG shown when the link is shared on Facebook
  },

  video: {
    overline: 'Pozrite sa',
    title: 'Ukážka z kurzu',
    // Poster shown before the video is played (an image name from ./images/).
    poster: 'card',
    quote:
      'Dievčatá, nepotrebujete nič iné, len čas, dobrú náladu a chuť naučiť sa niečo nové. A keď sa to nepodarí na prvýkrát, podarí sa na druhýkrát.',
  },

  learn: {
    overline: 'Krok za krokom',
    title: 'Čo sa naučíte',
    items: [
      {
        title: 'Základná bielková poleva',
        text: 'Pripravíte ju z práškového cukru, bielka, citróna a glukózového sirupu. Ukážem vám, prečo ju miešať na najnižších otáčkach a len jednou metličkou.',
      },
      {
        title: 'Poleva na jemné linky',
        text: 'Ako pripraviť polevu (royal icing) tak, aby ste ňou vedeli ťahať tenké a rovné linky.',
      },
      {
        title: 'Práca so zdobiacim vrecúškom',
        text: 'Ako vrecúško naplniť, ako ho správne držať a koľko zastrihnúť zo špičky.',
      },
      {
        title: 'Tréning na šablóne',
        text: 'Rovné linky, mriežky a oblúčiky si najprv vyskúšate na šablóne, ktorú si vytlačíte. V pokoji, kým sa ruka neuvoľní.',
      },
      {
        title: 'Čipka z mriežky',
        text: 'Mriežkové čipkové vzory, ktoré vyplníte tak, že z nich vznikne motív snehovej vločky.',
      },
      {
        title: 'Vylievanie plôch',
        text: 'Ako vyliať plochu rovnomerne a hladko. K tomu najčastejšie chyby začiatočníkov a ako ich opraviť.',
      },
      {
        title: 'Efekt priesvitného ľadu',
        text: 'Jemný ľadový efekt, ktorý namaľujete štetcom zriedenou polevou.',
      },
      {
        title: 'Sušenie do lesku',
        text: 'Ako medovníky sušiť v sušičke na ovocie alebo v rúre, aby mala poleva pekný lesk.',
      },
      {
        title: 'Záverečné detaily',
        text: 'Vločky, vlnovky, bodky a medvedík s očkami a mašličkou.',
      },
    ],
  },

  make: {
    overline: 'Vaša vianočná sada',
    title: 'Čo vytvoríte',
    text: 'Spolu nazdobíme celú vianočnú sadu: zvonček, srdiečka, vianočnú guľu, stromček, korčuľu, rukavičku a medvedíka.',
    // TEMP IMAGES: all gallery photos come from the medovnikysona.sk gallery.
    // Replace them with photos of the set from this course (bell, hearts,
    // bauble, tree, skate, mitten, teddy bear).
    gallery: [
      { image: 'gallery-1', alt: 'Krabička plná červeno bielych vianočných medovníkov: srdiečka, zvončeky, rukavičky, domček a korčuľa' },
      { image: 'gallery-2', alt: 'Vianočné medovníky v sivých a červených tónoch: vločka, srdiečka, zvonček, korčuľa a domček' },
      { image: 'gallery-3', alt: 'Červené medovníky s bielymi vločkami: čiapka, rukavička, domček a hviezda' },
      { image: 'gallery-4', alt: 'Medovníkové korčule v pastelových farbách s jemnými bielymi detailmi' },
      { image: 'gallery-5', alt: 'Medovníkové vianočné gule a srdce s čipkovým zdobením na zavesenie' },
      { image: 'gallery-6', alt: 'Červené a biele medovníkové srdiečka v prútenom venčeku' },
    ],
  },

  audience: {
    overline: 'Nebojte sa',
    title: 'Pre koho je kurz',
    text: 'Nepotrebujete žiadne skúsenosti. Všetko vám ukážem pekne od začiatku, pomaly a zblízka. Video môžete kedykoľvek zastaviť, vrátiť a pozrieť si znova.',
    points: [
      'Pre úplných začiatočníkov, ktorí ešte nikdy nezdobili.',
      'Pre tých, ktorí to už skúšali, ale poleva ich zatiaľ neposlúchala.',
      'Pre všetkých, ktorí chcú mať na Vianoce na stole vlastné medovníky alebo nimi obdarovať blízkych.',
      'Pre každého, kto sa chce učiť doma, vlastným tempom a bez stresu.',
    ],
  },

  needs: {
    overline: 'Príprava',
    title: 'Čo budete potrebovať',
    groups: [
      {
        title: 'Na polevu',
        items: ['Práškový cukor', 'Vaječné bielky', 'Citrón', 'Glukózový sirup'],
      },
      {
        title: 'Pomôcky',
        items: [
          'Kuchynský robot alebo ručný mixér s metličkou',
          'Jednorazové zdobiace vrecúška',
          'Nožnice',
          'Tenký štetec',
          'Špáradlo na drobné opravy',
          'Sušička na ovocie alebo rúra',
          'Vytlačená šablóna na tréning',
        ],
      },
      {
        title: 'Medovníky',
        items: [
          'Upečené medovníky na zdobenie',
          'Tvary: zvonček, srdiečko, guľa, stromček, korčuľa, rukavička a medvedík',
        ],
      },
    ],
    note: 'A hlavne: čas, dobrú náladu a chuť naučiť sa niečo nové.',
  },

  info: {
    overline: 'Dobré vedieť',
    title: 'Praktické informácie',
    items: [
      { label: 'Dĺžka', value: '{{length}} videa' },
      { label: 'Prístup', value: 'Doživotný online prístup' },
      { label: 'Zariadenia', value: 'Mobil, tablet aj počítač' },
      { label: 'Jazyk', value: 'Slovenčina. Dobre jej rozumejú aj Česi.' },
    ],
  },

  faq: {
    overline: 'Máte otázku?',
    title: 'Časté otázky',
    items: [
      {
        q: 'Ako sa ku kurzu dostanem po zaplatení?',
        a: 'Hneď po zaplatení vám príde e-mail s prihlasovacími údajmi do členskej sekcie, kde nájdete všetky videá. Ak e-mail nevidíte, pozrite sa aj do priečinka so spamom alebo hromadnou poštou.',
      },
      {
        q: 'Ako dlho budem mať ku kurzu prístup?',
        a: 'Prístup je doživotný. Ku kurzu sa môžete vracať kedykoľvek, napríklad každý rok pred Vianocami.',
      },
      {
        q: 'Môžem kurz pozerať na mobile?',
        a: 'Áno. Kurz funguje na mobile, tablete aj počítači, stačí pripojenie na internet. Pri zdobení je praktické mať video hneď vedľa seba, napríklad na tablete.',
      },
      {
        q: 'Čo ak sa mi to nepodarí na prvýkrát?',
        a: 'To je úplne v poriadku. Ak sa to nepodarí na prvýkrát, podarí sa na druhýkrát. Video si môžete zastaviť, vrátiť a pozrieť znova, koľkokrát potrebujete, a linky si môžete trénovať na šablóne, kým sa ruka neuvoľní.',
      },
      {
        q: 'Dostanem faktúru?',
        a: 'Áno. Faktúru dostanete automaticky e-mailom po zaplatení.',
      },
    ],
    contactText: 'Neodpovedala som na vašu otázku? Napíšte mi na',
  },

  finalCta: {
    overline: 'Tak čo, dievčatá?',
    title: 'Pustite sa do toho so mnou',
    text: 'Stačí čas, dobrá nálada a chuť naučiť sa niečo nové. Všetko ostatné vám ukážem.',
  },
};

// Course #1. The folder name ("vianocne-medovniky") is the URL:
// https://kurzy.medovnikysona.sk/vianocne-medovniky/
//
// Price, checkout link, video and length are NOT here: they are in config.mjs.
// You can use these tokens in any text below, they are filled in from config.mjs:
//   {{price}}  {{length}}  {{email}}
//
// Images refer to files in ./images/ named "<name>-<width>.webp".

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
      'Naučte sa zdobiť vianočné medovníky doma so Soňou. Bielková poleva, tenké linky, mriežky, vylievanie plôch a hotová vianočná sada. Prístup zostáva na vašom účte.',
  },

  images: {
    hero: 'hero', // the finished set from the course
    heroAlt: 'Vianočná sada medovníkov s bielou polevou na tanieri: medvedík, guľa, stromček, korčuľa, rukavička, hviezda, srdiečka a zvonček',
    card: 'card',
    cardAlt: 'Vianočná sada medovníkov s bielou polevou na tanieri',
    og: 'og.jpg', // 1200 x 630 px JPG shown when the link is shared on Facebook
  },

  // Optional short note under the "Kúpiť kurz" buttons, e.g. buyNote: 'Kurz sa sprístupní ihneď po zaplatení.'
  // Not used now: the systeme.io order page shows this information and the consent checkbox.

  video: {
    overline: 'Pozrite sa',
    title: 'Ukážka z kurzu',
    // Poster shown before the video is played (an image name from ./images/).
    poster: 'poster',
    quote:
      'Dievčatá, nepotrebujete nič iné, len čas, dobrú náladu a chuť naučiť sa niečo nové. A keď sa to nepodarí na prvýkrát, podarí sa na druhýkrát.',
    // Photos from the course shown under the video (image names from ./images/).
    // Order: medovníky, Soňa, detail, medovníky (the two medovníky photos sit diagonally in the 2 x 2 grid).
    photos: [
      { image: 'learn-3', alt: 'Zdobenie čipkového vzoru na medovníkovom zvončeku' },
      { image: 'learn-5', alt: 'Soňa Višňovská, lektorka kurzu' },
      { image: 'learn-6', alt: 'Zdobenie mriežky na medovníkovom zvončeku' },
      { image: 'learn-4', alt: 'Snehová vločka zo zdobiaceho vrecúška na medovníkovej rukavičke' },
    ],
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
    text: 'Spolu nazdobíme celú vianočnú sadu: zvonček, srdiečka, vianočnú guľu, stromček, korčuľu, rukavičku, hviezdu a medvedíka.',
    gallery: [
      { image: 'gallery-1', alt: 'Medovníková hviezda s bielou polevou a jemnou snehovou vločkou v strede' },
      { image: 'gallery-2', alt: 'Detail čipkového mriežkového vzoru na medovníkovom zvončeku a srdiečku' },
      { image: 'gallery-3', alt: 'Medovníkový medvedík s čiapkou, očkami a mašličkou' },
      { image: 'gallery-4', alt: 'Medovníkový stromček s priesvitným ľadovým efektom a vločkou' },
      { image: 'gallery-5', alt: 'Medovníková korčuľa so šnúrkami a jemným ľadovým efektom' },
      { image: 'gallery-6', alt: 'Medovníková rukavička s bielou polevou a vločkou v strede' },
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
    // Cross link, shown only while that course is published.
    link: { course: 'vitraz-na-medovniku', text: 'Už zdobiť viete? Skúste kurz Vitráž na medovníku' },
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
      { label: 'Dĺžka', value: '{{length}}' },
      { label: 'Prístup', value: 'Zostáva na vašom účte' },
      { label: 'Zariadenia', value: 'Mobil, tablet aj počítač' },
      { label: 'Jazyk', value: 'Slovenčina' },
    ],
  },

  faq: {
    overline: 'Máte otázku?',
    title: 'Časté otázky',
    items: [
      {
        q: 'Ako sa ku kurzu dostanem po zaplatení?',
        a: 'Hneď po zaplatení vám prídu dva e-maily. V prvom je odkaz na nastavenie hesla, v druhom potvrdenie o platbe a faktúra v PDF. Nikde sa nemusíte registrovať: prihlasovacím menom je e-mail, ktorý zadáte pri objednávke. Po prihlásení nájdete kurz na adrese kurz.medovnikysona.sk/school/course/vianocne-medovniky.',
      },
      {
        q: 'Čo ak mi e-mail nepríde?',
        a: 'Pozrite sa do priečinka Spam alebo Promo akcie. Ak tam e-mail nie je, napíšte mi na {{email}} a prístup vám pošlem.',
      },
      {
        q: 'Čo ak zabudnem heslo?',
        a: 'Na prihlasovacej stránke kliknite na odkaz „Zabudli ste heslo?“. Na váš e-mail vám príde odkaz na nastavenie nového hesla.',
      },
      {
        q: 'Ako dlho budem mať ku kurzu prístup?',
        a: 'Prístup zostáva na vašom účte a môžete sa k nemu kedykoľvek vrátiť, napríklad každý rok pred Vianocami.',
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
        a: 'Áno. Faktúru v PDF dostanete automaticky e-mailom hneď po zaplatení, spolu s potvrdením o platbe.',
      },
      {
        q: 'Môžem kurz vrátiť?',
        a: 'Kurz sa sprístupní hneď po zaplatení, preto pri objednávke súhlasíte s tým, že strácate právo odstúpiť od zmluvy do 14 dní. Ak by ste však mali s kurzom akýkoľvek problém, napíšte mi a spolu ho vyriešime.',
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

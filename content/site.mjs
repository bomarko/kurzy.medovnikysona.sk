// Homepage copy and shared texts. Images live in src/static/img/.
// Image names refer to "<name>-<width>.webp" files (see README, "Obrázky").

export default {
  siteName: 'Medovníky Soňa',

  seo: {
    title: 'Online kurzy zdobenia medovníkov so Soňou | Medovníky Soňa',
    description:
      'Naučte sa zdobiť medovníky doma, vlastným tempom. Online videokurzy od Sone Višňovskej, aj pre úplných začiatočníkov. Prístup zostáva na vašom účte.',
    // 1200 x 630 px JPG in src/static/img/
    ogImage: 'og-home.jpg', // the finished set from the course
  },

  hero: {
    overline: 'Medovníky Soňa',
    title: 'Online kurzy zdobenia medovníkov\nso Soňou', // \n = new line
    text: 'Naučte sa zdobiť medovníky doma, vlastným tempom. Videá si pustíte kedykoľvek a koľkokrát potrebujete.',
    button: 'Pozrieť kurzy',
    image: 'home-hero', // from medovnikysona.sk
    imageAlt: 'Soňa pri maľovaní medovníkov',
  },

  benefits: [
    { title: 'Prístup ku kurzu', text: 'Prístup zostáva na vašom účte a môžete sa k nemu kedykoľvek vrátiť.' },
    { title: 'Mobil, tablet aj počítač', text: 'Pozeráte, kde a kedy sa vám to hodí.' },
    { title: 'Aj pre začiatočníkov', text: 'Všetko vám ukážem pekne od začiatku.' },
  ],

  courses: {
    overline: 'Učte sa doma, vlastným tempom',
    title: 'Kurzy',
  },

  about: {
    overline: 'Kto vás bude učiť',
    title: 'O mne',
    image: 'about', // from the course video
    imageAlt: 'Soňa zdobí medovníkové srdiečko jemnou mriežkou',
    paragraphs: [
      'Volám sa Soňa Višňovská a zdobenie a pečenie medovníčkov je mojou srdcovkou.',
      'Na mojich kurzoch v Malom Čepčíne sa ma stále pýtate to isté: ako robím tie tenké linky, ako pripravím polevu, aby bola krásne hladká, a ako vylievam plochy. Nie každá sa však ku mne na kurz dostane. Preto som všetko, čo viem, nahrala do videí, aby ste sa to mohli naučiť aj vy, doma pri vlastnom stole.',
      'Váš prvotný strach, či to zvládnete, rýchlo vystrieda hrdosť na seba samú. A to je najviac.',
    ],
    quote:
      'Dievčatá, nepotrebujete nič iné, len čas, dobrú náladu a chuť naučiť sa niečo nové. A keď sa to nepodarí na prvýkrát, podarí sa na druhýkrát.',
    linkText: 'Moje práce nájdete na medovnikysona.sk',
  },

  footer: {
    tagline: 'Online kurzy zdobenia medovníkov',
    mainSiteText: 'Medovníky Soňa',
    termsText: 'Obchodné podmienky',
    privacyText: 'Ochrana osobných údajov',
    withdrawalFormText: 'Formulár na odstúpenie od zmluvy',
    // The exact wording "Odstúpiť od zmluvy tu" is required by consumer law (online withdrawal function).
    withdrawalOnlineText: 'Odstúpiť od zmluvy tu',
    copyrightNotice:
      'Texty, fotografie a videá sú autorským dielom Sone Višňovskej. Ich kopírovanie a šírenie bez súhlasu nie je dovolené.',
  },
};

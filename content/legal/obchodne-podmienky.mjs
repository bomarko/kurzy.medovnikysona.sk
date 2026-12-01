// Obchodné podmienky (terms of sale). DRAFT: have it reviewed before relying on it.
// Seller data comes from config.mjs (seller). Tokens: {{seller}} {{address}} {{ico}} {{dic}} {{vat}}
// {{register}} {{phone}} {{email}} {{soi}} {{payment}} {{site}} {{updated}}
// Legal basis checked 2026-12-01: zákon č. 108/2024 Z. z. o ochrane spotrebiteľa (§ 17 ods. 10,
// § 19 ods. 1 písm. m)), Občiansky zákonník (§ 852a a nasl. digitálne plnenie).

export default {
  slug: 'obchodne-podmienky',
  title: 'Obchodné podmienky',
  description: 'Obchodné podmienky predaja online kurzov zdobenia medovníkov na kurzy.medovnikysona.sk.',
  updated: '1. 12. 2026',
  // While true: a "návrh" note is shown on the page, search engines are told not to index it,
  // and the build prints a reminder. Set to false once the document has been reviewed.
  draft: true,

  sections: [
    {
      heading: '1. Predávajúci',
      paragraphs: [
        'Predávajúcim a poskytovateľom online kurzov na stránke {{site}} je {{seller}}, s miestom podnikania {{address}}, IČO: {{ico}}, DIČ: {{dic}}, {{vat}}, zapísaná v {{register}} (ďalej len „predávajúca“).',
        'Kontakt: e-mail {{email}}, telefón {{phone}}.',
        'Orgán dozoru: Slovenská obchodná inšpekcia, {{soi}}.',
      ],
    },
    {
      heading: '2. Úvodné ustanovenia',
      paragraphs: [
        'Tieto obchodné podmienky upravujú práva a povinnosti predávajúcej a kupujúceho pri predaji online videokurzov (ďalej len „kurz“) prostredníctvom stránky {{site}}.',
        'Kupujúcim je spotrebiteľ, teda fyzická osoba, ktorá pri uzatváraní a plnení zmluvy nekoná v rámci svojej podnikateľskej činnosti alebo povolania, alebo podnikateľ. Ustanovenia, ktoré sa týkajú iba spotrebiteľov, sú v texte výslovne označené.',
        'Objednávky, platby, prístup ku kurzu a vystavovanie faktúr technicky zabezpečuje platforma systeme.io, ktorú prevádzkuje spoločnosť ITACWT Limited (Írsko). Zmluva sa však uzatvára výlučne medzi kupujúcim a predávajúcou.',
        'Zmluva sa uzatvára v slovenskom jazyku. Kurz je v slovenskom jazyku.',
      ],
    },
    {
      heading: '3. Predmet zmluvy',
      paragraphs: [
        'Predmetom zmluvy je poskytnutie prístupu k online videokurzu, teda digitálneho obsahu, ktorý sa nedodáva na hmotnom nosiči. Obsah, rozsah a cena kurzu sú uvedené na stránke kurzu v čase objednávky.',
        'Kurz je určený výlučne na osobné, nekomerčné použitie kupujúceho.',
      ],
    },
    {
      heading: '4. Objednávka a uzavretie zmluvy',
      paragraphs: [
        'Kupujúci objedná kurz tlačidlom „Kúpiť kurz“, ktoré ho presmeruje na objednávkový formulár. Pred odoslaním objednávky má kupujúci možnosť skontrolovať a opraviť zadané údaje.',
        'Odoslaním objednávky s povinnosťou platby a jej úhradou vzniká medzi kupujúcim a predávajúcou zmluva. Uzavretie zmluvy predávajúca potvrdí e-mailom.',
      ],
    },
    {
      heading: '5. Cena a platobné podmienky',
      paragraphs: [
        'Ceny kurzov sú uvedené v eurách a sú konečné. Kupujúci neplatí žiadne ďalšie poplatky.',
        'Kurz je možné zaplatiť nasledujúcimi spôsobmi: {{payment}}. Platba sa realizuje pri objednávke.',
        'Faktúru (doklad o kúpe) dostane kupujúci elektronicky na e-mailovú adresu uvedenú v objednávke.',
      ],
    },
    {
      heading: '6. Dodanie a prístup ku kurzu',
      paragraphs: [
        'Prístup ku kurzu sa sprístupní bezodkladne po prijatí platby. Kupujúci dostane na e-mailovú adresu uvedenú v objednávke prihlasovacie údaje do členskej sekcie platformy systeme.io, kde kurz nájde.',
        'Prístup ku kurzu je časovo neobmedzený („doživotný“), a to po celú dobu, počas ktorej predávajúca kurz prevádzkuje. Ak by predávajúca prevádzkovanie kurzu ukončila, oznámi to kupujúcim e-mailom najmenej 60 dní vopred, aby si kurz mohli dopozerať.',
        'Na pozeranie kurzu je potrebné zariadenie (mobilný telefón, tablet alebo počítač) s aktuálnym internetovým prehliadačom a pripojenie na internet.',
        'Ak kupujúci nedostane prístupové údaje do 24 hodín od zaplatenia, mal by skontrolovať priečinok so spamom a potom kontaktovať predávajúcu na {{email}}.',
      ],
    },
    {
      heading: '7. Odstúpenie od zmluvy (spotrebitelia)',
      paragraphs: [
        'Spotrebiteľ má vo všeobecnosti právo odstúpiť od zmluvy uzavretej na diaľku do 14 dní od jej uzavretia bez uvedenia dôvodu.',
        'Keďže kurz je digitálny obsah, ktorý sa nedodáva na hmotnom nosiči, a jeho dodávanie začína ihneď po zaplatení, spotrebiteľ pri objednávke výslovne súhlasí so začatím dodávania digitálneho obsahu pred uplynutím lehoty na odstúpenie od zmluvy a vyhlasuje, že bol riadne poučený o tom, že vyjadrením tohto súhlasu stráca právo na odstúpenie od zmluvy. Spotrebiteľ preto nemôže od zmluvy odstúpiť (§ 19 ods. 1 písm. m) zákona č. 108/2024 Z. z. o ochrane spotrebiteľa). Predávajúca udelenie súhlasu a vyhlásenia potvrdí spotrebiteľovi v potvrdzujúcom e-maile.',
        'Ak by spotrebiteľ súhlas podľa predchádzajúceho odseku neudelil, môže od zmluvy odstúpiť do 14 dní od jej uzavretia zaslaním jednoznačného vyhlásenia na {{email}}. Predávajúca mu v takom prípade vráti zaplatenú sumu do 14 dní rovnakým spôsobom, akým bola zaplatená.',
      ],
    },
    {
      heading: '8. Zodpovednosť za vady a reklamácie',
      paragraphs: [
        'Predávajúca zodpovedá za to, že kurz zodpovedá popisu na stránke kurzu a že je kupujúcemu prístupný. Práva kupujúceho z vadného plnenia sa riadia Občianskym zákonníkom (najmä § 852a a nasl. o digitálnom plnení).',
        'Ak kurz nefunguje alebo nie je prístupný, kupujúci to oznámi (reklamuje) e-mailom na {{email}} a čo najpresnejšie popíše problém. Predávajúca potvrdí prijatie reklamácie a vybaví ju bez zbytočného odkladu, najneskôr do 30 dní od jej uplatnenia. Predávajúca najprv vadu odstráni, a ak to nie je možné, kupujúci má právo na primeranú zľavu alebo na odstúpenie od zmluvy.',
        'Za vadu sa nepovažuje, ak kurz nie je možné pozerať z dôvodov na strane kupujúceho (napríklad nefunkčné pripojenie na internet alebo zastaraný prehliadač). Za vadu sa tiež nepovažuje, ak sa kupujúcemu výsledok zdobenia hneď nepodarí: kurz učí techniky, výsledok závisí od cviku.',
      ],
    },
    {
      heading: '9. Autorské práva a licencia',
      paragraphs: [
        'Kurz, a to najmä videá, texty, fotografie a šablóny, je autorským dielom predávajúcej a je chránený autorským zákonom.',
        'Zaplatením kurzu získava kupujúci nevýhradnú, neprenosnú licenciu na pozeranie kurzu a na použitie šablón výlučne pre vlastnú, nekomerčnú potrebu.',
      ],
      items: [
        'Kupujúci nesmie poskytovať svoje prihlasovacie údaje iným osobám ani sprístupňovať kurz tretím osobám.',
        'Kupujúci nesmie kurz ani jeho časti nahrávať, sťahovať, kopírovať, rozmnožovať, verejne šíriť alebo predávať.',
        'Kupujúci nesmie kurz ani jeho šablóny používať na vedenie vlastných platených kurzov alebo na iné komerčné účely.',
      ],
      after: [
        'Medovníky, ktoré si kupujúci podľa kurzu nazdobí, mu patria a môže ich používať, darovať aj predávať. Pri zverejnení fotografií bude predávajúcu tešiť, ak uvedie, že sa techniky naučil na kurze Medovníky Soňa.',
        'Pri porušení týchto pravidiel môže predávajúca kupujúcemu zablokovať prístup ku kurzu bez náhrady a uplatniť nárok na náhradu škody.',
      ],
    },
    {
      heading: '10. Alternatívne riešenie sporov (spotrebitelia)',
      paragraphs: [
        'Ak spotrebiteľ nie je spokojný so spôsobom, ktorým predávajúca vybavila jeho reklamáciu, alebo sa domnieva, že porušila jeho práva, môže sa na ňu obrátiť so žiadosťou o nápravu na {{email}}. Ak predávajúca na žiadosť odpovie zamietavo alebo na ňu neodpovie do 30 dní, spotrebiteľ môže podať návrh na začatie alternatívneho riešenia sporu subjektu alternatívneho riešenia spotrebiteľských sporov, najmä Slovenskej obchodnej inšpekcii (www.soi.sk), podľa zákona č. 391/2015 Z. z.',
      ],
    },
    {
      heading: '11. Ochrana osobných údajov',
      paragraphs: [
        'Spracúvanie osobných údajov kupujúcich je popísané v dokumente Ochrana osobných údajov na stránke {{site}}/ochrana-osobnych-udajov/.',
      ],
    },
    {
      heading: '12. Záverečné ustanovenia',
      paragraphs: [
        'Zmluvné vzťahy sa riadia právom Slovenskej republiky. Spotrebiteľ s obvyklým pobytom v inom štáte (napríklad v Českej republike) nestráca ochranu, ktorú mu poskytujú kogentné ustanovenia práva štátu jeho obvyklého pobytu.',
        'Predávajúca môže tieto obchodné podmienky meniť. Na zmluvu sa vždy použije znenie platné v čase objednávky.',
        'Tieto obchodné podmienky nadobúdajú účinnosť dňa {{updated}}.',
      ],
    },
  ],
};

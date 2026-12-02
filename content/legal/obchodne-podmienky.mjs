// Obchodné podmienky (terms of sale), v2 of 2 December 2026. DRAFT until reviewed.
// Seller data comes from config.mjs (seller). Tokens: {{seller}} {{address}} {{ico}} {{dic}} {{vat}}
// {{registerOffice}} {{registerNumber}} {{phone}} {{email}} {{soiRegion}} {{soiAddress}} {{site}}
// {{effective}} {{termsUrl}} {{privacyUrl}} {{formUrl}} {{onlineUrl}}
// Text formatting: **bold**, [link text](/url/). A paragraph given as an array is printed as lines.
// Legal basis: zákon č. 108/2024 Z. z. o ochrane spotrebiteľa (§ 17 ods. 10, § 19 ods. 1 písm. m)),
// Občiansky zákonník (digitálne plnenie), zákon č. 391/2015 Z. z. (ARS).

export default {
  slug: 'obchodne-podmienky',
  title: 'Obchodné podmienky',
  description: 'Obchodné podmienky predaja online kurzov zdobenia medovníkov na kurzy.medovnikysona.sk.',
  updated: '{{effective}}',
  // While true: a "návrh" note is shown on the page, search engines are told not to index it,
  // and the build prints a reminder. Set to false once the document has been reviewed.
  draft: true,

  sections: [
    {
      heading: '1. Predávajúca',
      paragraphs: [
        'Predávajúcou a poskytovateľkou online kurzov na stránke {{site}} je:',
        [
          '**{{seller}}**',
          'miesto podnikania: {{address}}',
          'IČO: {{ico}}, DIČ: {{dic}}',
          'zapísaná v živnostenskom registri Okresného úradu {{registerOffice}}, číslo živnostenského registra {{registerNumber}}',
          '{{vat}}',
          '(ďalej len „predávajúca“)',
        ],
        'Kontakt: e-mail {{email}}, telefón {{phone}}.',
        'Orgán dozoru: Slovenská obchodná inšpekcia, Inšpektorát SOI pre {{soiRegion}}, {{soiAddress}}.',
      ],
    },
    {
      heading: '2. Úvodné ustanovenia',
      paragraphs: [
        '2.1 Tieto obchodné podmienky upravujú práva a povinnosti predávajúcej a kupujúceho pri predaji online videokurzov (ďalej len „kurz“) prostredníctvom stránky {{site}} a objednávkového formulára na platby.medovnikysona.sk.',
        '2.2 Kupujúcim je spotrebiteľ, teda fyzická osoba, ktorá pri uzatváraní a plnení zmluvy nekoná v rámci svojej podnikateľskej činnosti alebo povolania, alebo podnikateľ. Ustanovenia, ktoré sa týkajú iba spotrebiteľov, sú v texte výslovne označené.',
        '2.3 Objednávky, platby, používateľský účet, prístup ku kurzu a doklady o kúpe technicky zabezpečuje platforma systeme.io, ktorú prevádzkuje spoločnosť ITACWT Limited (Írsko). Platby kartou spracúva platobná brána Stripe. Zmluva sa však uzatvára výlučne medzi kupujúcim a predávajúcou.',
        '2.4 Zmluva sa uzatvára v slovenskom jazyku. Kurz je v slovenskom jazyku.',
        '2.5 Vzťahy, ktoré tieto obchodné podmienky neupravujú, sa riadia najmä Občianskym zákonníkom (zákon č. 40/1964 Zb.) a zákonom č. 108/2024 Z. z. o ochrane spotrebiteľa.',
      ],
    },
    {
      heading: '3. Informácie pred objednávkou',
      paragraphs: [
        'Pred odoslaním objednávky predávajúca kupujúceho jasne a zrozumiteľne informuje najmä o obsahu a rozsahu kurzu, o jeho cene, o spôsobe platby, o spôsobe a dobe sprístupnenia kurzu, o technických požiadavkách, o tom, že spotrebiteľ súhlasom so sprístupnením kurzu stráca právo na odstúpenie od zmluvy, o zodpovednosti za vady, o možnosti alternatívneho riešenia sporov a o spracúvaní osobných údajov. Tieto informácie sú uvedené na stránke kurzu, v objednávkovom formulári a v týchto obchodných podmienkach.',
      ],
    },
    {
      heading: '4. Predmet zmluvy',
      paragraphs: [
        '4.1 Predmetom zmluvy je poskytnutie prístupu k online videokurzu, teda digitálneho obsahu, ktorý sa nedodáva na hmotnom nosiči. Obsah, rozsah a cena kurzu sú uvedené na stránke kurzu v čase objednávky.',
        '4.2 Kurz je určený výlučne na osobné, nekomerčné použitie kupujúceho.',
      ],
    },
    {
      heading: '5. Objednávka a uzavretie zmluvy',
      paragraphs: [
        '5.1 Kupujúci si kurz objedná tlačidlom „Kúpiť kurz“, ktoré ho presmeruje na objednávkový formulár. V ňom vyplní meno, priezvisko a e-mailovú adresu a zvolí spôsob platby.',
        '5.2 Pred odoslaním objednávky má kupujúci možnosť skontrolovať a opraviť zadané údaje.',
        '5.3 Pred odoslaním objednávky kupujúci zaškrtnutím políčka potvrdí, že sa oboznámil s týmito obchodnými podmienkami a súhlasí s nimi. Spotrebiteľ zároveň samostatným zaškrtnutím políčka udelí súhlas podľa bodu 8.2. Políčka nie sú vopred zaškrtnuté.',
        '5.4 Kupujúci odošle objednávku tlačidlom „Objednať s povinnosťou platby“. Zmluva vzniká úspešným zaplatením ceny, najneskôr však sprístupnením kurzu kupujúcemu.',
        '5.5 Uzavretie zmluvy predávajúca potvrdí kupujúcemu e-mailom bez zbytočného odkladu (potvrdenie objednávky). Potvrdenie obsahuje údaje o kurze a cene, odkaz na tieto obchodné podmienky a u spotrebiteľa aj potvrdenie súhlasu podľa bodu 8.2.',
        '5.6 Predávajúca môže ceny kurzov kedykoľvek zmeniť. Zmena ceny sa nevzťahuje na zmluvy uzavreté pred zmenou.',
      ],
    },
    {
      heading: '6. Cena a platobné podmienky',
      paragraphs: [
        '6.1 Ceny kurzov sú uvedené v eurách a sú konečné. Predávajúca nie je platiteľkou DPH. Kupujúci neplatí žiadne ďalšie poplatky.',
        '6.2 Kurz je možné zaplatiť platobnou kartou (napríklad Visa, Mastercard), prípadne cez Apple Pay alebo Google Pay, ak ich zariadenie kupujúceho podporuje. Platby spracúva platobná brána Stripe (Stripe Payments Europe, Limited, Írsko). Platba sa realizuje pri objednávke.',
        '6.3 Doklad o kúpe (faktúru) dostane kupujúci elektronicky na e-mailovú adresu uvedenú v objednávke.',
      ],
    },
    {
      heading: '7. Dodanie, používateľský účet a prístup ku kurzu',
      paragraphs: [
        '7.1 Kurz sa sprístupní automaticky, bezodkladne po prijatí platby. Na e-mailovú adresu uvedenú v objednávke dostane kupujúci odkaz na nastavenie hesla do členskej sekcie platformy systeme.io, kde kurz nájde. Prihlasovacím menom je e-mailová adresa z objednávky. Používateľský účet sa vytvorí automaticky, kupujúci sa nemusí osobitne registrovať.',
        '7.2 Prístup ku kurzu je časovo neobmedzený („doživotný“), a to po celú dobu, počas ktorej predávajúca kurz prevádzkuje. Ak by predávajúca prevádzkovanie kurzu ukončila, oznámi to kupujúcim e-mailom najmenej 60 dní vopred, aby si kurz mohli dopozerať.',
        '7.3 Na pozeranie kurzu je potrebné zariadenie (mobilný telefón, tablet alebo počítač) s aktuálnym internetovým prehliadačom a pripojenie na internet. Tieto technické prostriedky si zabezpečuje kupujúci.',
        '7.4 Ak kupujúci nedostane prístupové údaje do 24 hodín od zaplatenia, mal by skontrolovať priečinok so spamom a potom kontaktovať predávajúcu na {{email}}. Ak kupujúci zabudne heslo, obnoví ho cez odkaz na zabudnuté heslo na prihlasovacej stránke. Ak zadal nesprávnu e-mailovú adresu alebo k nej stratil prístup, predávajúca mu po overení nákupu sprístupní kurz na inú e-mailovú adresu.',
        '7.5 Prístup ku kurzu je určený výlučne kupujúcemu. Kupujúci nesmie svoje prihlasovacie údaje poskytovať, predávať, prenajímať ani inak sprístupňovať tretím osobám.',
      ],
    },
    {
      heading: '8. Odstúpenie od zmluvy (spotrebitelia)',
      paragraphs: [
        '8.1 Spotrebiteľ má vo všeobecnosti právo odstúpiť od zmluvy uzavretej na diaľku do 14 dní od jej uzavretia bez uvedenia dôvodu.',
        '8.2 Kurz je digitálny obsah, ktorý sa nedodáva na hmotnom nosiči, a sprístupňuje sa ihneď po zaplatení. Spotrebiteľ preto pred odoslaním objednávky samostatným zaškrtnutím políčka, ktoré nie je vopred zaškrtnuté, výslovne súhlasí so začatím poskytovania digitálneho obsahu pred uplynutím lehoty na odstúpenie od zmluvy a vyhlasuje, že bol poučený o tom, že vyjadrením tohto súhlasu stráca právo na odstúpenie od zmluvy. Sprístupnením kurzu spotrebiteľ právo na odstúpenie od zmluvy stráca (§ 19 ods. 1 písm. m) zákona č. 108/2024 Z. z.). Predávajúca udelenie súhlasu a vyhlásenia potvrdí spotrebiteľovi v potvrdení objednávky na trvanlivom nosiči (e-mailom).',
        '8.3 Ak by spotrebiteľ súhlas podľa bodu 8.2 neudelil, alebo ak by mu kurz z akéhokoľvek dôvodu ešte nebol sprístupnený, môže od zmluvy odstúpiť do 14 dní od jej uzavretia. Odstúpenie môže oznámiť:',
      ],
      items: [
        'e-mailom na {{email}},',
        'listom na adresu predávajúcej,',
        'prostredníctvom online funkcie [Odstúpiť od zmluvy tu]({{onlineUrl}}) na stránke {{site}}.',
      ],
      after: [
        'Spotrebiteľ môže použiť [vzorový formulár na odstúpenie od zmluvy]({{formUrl}}), ktorý tvorí prílohu týchto obchodných podmienok, jeho použitie však nie je povinné. Lehota je zachovaná, ak spotrebiteľ odošle oznámenie najneskôr v posledný deň lehoty.',
        '8.4 Ak spotrebiteľ od zmluvy platne odstúpi, predávajúca mu vráti zaplatenú sumu najneskôr do 14 dní od doručenia oznámenia o odstúpení, rovnakým spôsobom, akým bola zaplatená, ak sa nedohodnú inak. Prijatie odstúpenia predávajúca spotrebiteľovi potvrdí e-mailom a zruší mu prístup ku kurzu.',
      ],
    },
    {
      heading: '9. Zodpovednosť za vady a reklamácie',
      paragraphs: [
        '9.1 Predávajúca zodpovedá za to, že kurz zodpovedá popisu na stránke kurzu a že je kupujúcemu prístupný. Práva kupujúceho z vadného plnenia sa riadia Občianskym zákonníkom (najmä ustanoveniami o digitálnom plnení).',
        '9.2 Vadou kurzu je najmä jeho nesúlad s popisom, nefunkčný alebo nedostupný prístup, technická porucha platformy, ktorá bráni riadnemu pozeraniu kurzu, alebo podstatná odchýlka obsahu od popisu.',
        '9.3 Kupujúci vadu oznámi (reklamuje) e-mailom na {{email}}. Uvedie svoje meno, e-mail použitý pri objednávke, čo najpresnejší popis problému (ideálne aj snímku obrazovky, zariadenie a prehliadač) a to, ako si želá reklamáciu vybaviť.',
        '9.4 Vadu kurzu, ktorý sa dodáva jednorazovo, môže spotrebiteľ vytknúť do dvoch rokov od jeho sprístupnenia. Predávajúca prijatie reklamácie bezodkladne potvrdí e-mailom a vybaví ju bez zbytočného odkladu, najneskôr do 30 dní od jej uplatnenia. Predávajúca najprv vadu odstráni (napríklad obnoví prístup alebo opraví video). Ak to nie je možné alebo sa to nepodarí v primeranej lehote, kupujúci má právo na primeranú zľavu alebo na odstúpenie od zmluvy.',
        '9.5 Za vadu sa nepovažuje, ak kurz nie je možné pozerať z dôvodov na strane kupujúceho, napríklad pre nefunkčné pripojenie na internet, zastaraný prehliadač alebo zariadenie, nesprávne zadanú e-mailovú adresu či stratu prihlasovacích údajov (s tými však predávajúca rada pomôže podľa bodu 7.4). Za vadu sa nepovažuje ani to, ak sa kupujúcemu výsledok zdobenia hneď nepodarí: kurz učí techniky, výsledok závisí od cviku.',
        '9.6 Práva spotrebiteľa zo zodpovednosti za vady nie je možné týmito obchodnými podmienkami obmedziť ani vylúčiť.',
      ],
    },
    {
      heading: '10. Autorské práva a licencia',
      paragraphs: [
        '10.1 Kurz, najmä videá, texty, fotografie a šablóny, je autorským dielom predávajúcej a je chránený autorským zákonom.',
        '10.2 Zaplatením kurzu získava kupujúci nevýhradnú, neprenosnú licenciu na pozeranie kurzu a na použitie šablón výlučne pre vlastnú, nekomerčnú potrebu.',
        '10.3 Kupujúci nesmie:',
      ],
      items: [
        'poskytovať svoje prihlasovacie údaje iným osobám ani sprístupňovať kurz tretím osobám,',
        'kurz ani jeho časti nahrávať, sťahovať, kopírovať, rozmnožovať, verejne šíriť alebo predávať,',
        'kurz ani jeho šablóny používať na vedenie vlastných platených kurzov alebo na iné komerčné účely.',
      ],
      after: [
        '10.4 Medovníky, ktoré si kupujúci podľa kurzu nazdobí, mu patria a môže ich používať, darovať aj predávať. Pri zverejnení fotografií bude predávajúcu tešiť, ak uvedie, že sa techniky naučil na kurze Medovníky Soňa.',
        '10.5 Pri dôvodnom podozrení na porušenie bodu 7.5 alebo 10.3 môže predávajúca kupujúcemu v nevyhnutnom rozsahu obmedziť alebo zrušiť prístup ku kurzu a uplatniť nárok na náhradu škody.',
      ],
    },
    {
      heading: '11. Alternatívne riešenie sporov (spotrebitelia)',
      paragraphs: [
        '11.1 Ak spotrebiteľ nie je spokojný so spôsobom, ktorým predávajúca vybavila jeho reklamáciu, alebo sa domnieva, že porušila jeho práva, môže sa na ňu obrátiť so žiadosťou o nápravu na {{email}}.',
        '11.2 Ak predávajúca na žiadosť odpovie zamietavo alebo na ňu neodpovie do 30 dní od jej odoslania, spotrebiteľ môže podať návrh na začatie alternatívneho riešenia sporu podľa zákona č. 391/2015 Z. z. Príslušným subjektom je Slovenská obchodná inšpekcia (www.soi.sk), prípadne iný oprávnený subjekt zapísaný v zozname vedenom Ministerstvom hospodárstva SR. Riešenie sporu pred SOI je bezplatné, iný subjekt môže požadovať poplatok najviac 5 € s DPH.',
      ],
    },
    {
      heading: '12. Ochrana osobných údajov',
      paragraphs: [
        'Spracúvanie osobných údajov kupujúcich je popísané v dokumente [Ochrana osobných údajov]({{privacyUrl}}).',
      ],
    },
    {
      heading: '13. Záverečné ustanovenia',
      paragraphs: [
        '13.1 Zmluvné vzťahy sa riadia právom Slovenskej republiky. Spotrebiteľ s obvyklým pobytom v inom štáte (napríklad v Českej republike) nestráca ochranu, ktorú mu poskytujú kogentné ustanovenia práva štátu jeho obvyklého pobytu.',
        '13.2 Ak sa niektoré ustanovenie týchto obchodných podmienok stane neplatným alebo neúčinným, nemá to vplyv na ostatné ustanovenia.',
        '13.3 Predávajúca môže tieto obchodné podmienky meniť. Na zmluvu sa vždy použije znenie platné v čase objednávky.',
        '13.4 Prílohou týchto obchodných podmienok je [vzorový formulár na odstúpenie od zmluvy]({{formUrl}}).',
        '13.5 Tieto obchodné podmienky nadobúdajú účinnosť dňa {{effective}}.',
      ],
    },
  ],
};

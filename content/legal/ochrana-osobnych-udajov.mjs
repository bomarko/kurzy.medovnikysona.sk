// Ochrana osobných údajov (privacy policy, GDPR), v2 of 2 December 2026. DRAFT until reviewed.
// Same tokens and formatting as obchodne-podmienky.mjs.
// Keep section 4 true: kurzy.medovnikysona.sk itself has no cookies, analytics or trackers.

export default {
  slug: 'ochrana-osobnych-udajov',
  title: 'Ochrana osobných údajov',
  description: 'Ako spracúvame osobné údaje pri predaji online kurzov na kurzy.medovnikysona.sk.',
  updated: '{{effective}}',
  draft: true,

  sections: [
    {
      heading: '1. Prevádzkovateľ',
      paragraphs: [
        'Prevádzkovateľom osobných údajov je {{seller}}, s miestom podnikania {{address}}, IČO: {{ico}} (ďalej len „prevádzkovateľ“ alebo „my“).',
        'V otázkach ochrany osobných údajov nás kontaktujte na {{email}} alebo na telefónnom čísle {{phone}}. Zodpovednú osobu sme nevymenovali, pretože nám to zákon neukladá.',
        'Osobné údaje spracúvame v súlade s nariadením (EÚ) 2016/679 (GDPR) a zákonom č. 18/2018 Z. z. o ochrane osobných údajov.',
      ],
    },
    {
      heading: '2. Aké údaje spracúvame, prečo a ako dlho',
      paragraphs: ['Spracúvame len údaje, ktoré potrebujeme:'],
      items: [
        '**Objednávka a prístup ku kurzu:** meno, priezvisko, e-mailová adresa, prípadne fakturačná adresa, ak ju uvediete, údaje o objednávke a platbe (produkt, cena, dátum, identifikátor platby, krajina). Právny základ: plnenie zmluvy (čl. 6 ods. 1 písm. b) GDPR). Doba: počas trvania prístupu ku kurzu.',
        '**Používateľský účet v členskej sekcii:** prihlasovací e-mail, heslo (uložené v zašifrovanej podobe, nevidíme ho), údaje o prihláseniach a o tom, ktoré lekcie ste si pozreli. Právny základ: plnenie zmluvy (čl. 6 ods. 1 písm. b) GDPR). Doba: počas trvania prístupu ku kurzu.',
        '**Súhlasy pri objednávke:** záznam o tom, že ste súhlasili s obchodnými podmienkami a so sprístupnením kurzu pred uplynutím lehoty na odstúpenie od zmluvy. Právny základ: zákonná povinnosť (čl. 6 ods. 1 písm. c) GDPR, zákon č. 108/2024 Z. z.) a oprávnený záujem na preukázaní súhlasu (čl. 6 ods. 1 písm. f) GDPR). Doba: počas plynutia premlčacích lehôt.',
        '**Účtovníctvo a doklady o kúpe:** údaje na doklade. Právny základ: zákonná povinnosť (čl. 6 ods. 1 písm. c) GDPR, zákon č. 431/2002 Z. z. o účtovníctve a daňové predpisy). Doba: 10 rokov od konca roka, ktorého sa týkajú.',
        '**Reklamácie, odstúpenie od zmluvy a komunikácia:** údaje, ktoré nám pošlete e-mailom alebo cez formulár. Právny základ: plnenie zmluvy a zákonná povinnosť pri reklamáciách a odstúpení, inak náš oprávnený záujem odpovedať na vaše otázky (čl. 6 ods. 1 písm. f) GDPR). Doba: kým je to potrebné na vybavenie, pri reklamáciách počas trvania nárokov.',
        '**Ochrana našich práv:** údaje o objednávke a prístupe. Právny základ: oprávnený záujem na preukázaní, uplatnení alebo obhajobe právnych nárokov (čl. 6 ods. 1 písm. f) GDPR). Doba: počas plynutia premlčacích lehôt.',
        '**Novinky e-mailom:** e-mailová adresa, len ak ste sa na odber prihlásili. Právny základ: súhlas (čl. 6 ods. 1 písm. a) GDPR), ktorý môžete kedykoľvek odvolať odkazom v každom e-maile. Doba: do odvolania súhlasu.',
      ],
      after: [
        'Platobné údaje (napríklad číslo karty) nespracúvame. Zadávate ich priamo do platobnej brány Stripe a my ich nevidíme.',
      ],
    },
    {
      heading: '3. Komu údaje poskytujeme',
      paragraphs: ['Vaše údaje nepredávame. Na prevádzku kurzov využívame týchto sprostredkovateľov a príjemcov:'],
      items: [
        '**ITACWT Limited (Írsko), prevádzkovateľ platformy systeme.io:** objednávkový formulár, členská sekcia s kurzom, používateľské účty, e-maily a doklady o kúpe. Údaje sú podľa informácií systeme.io uložené na serveroch v Írsku (Amazon Web Services).',
        '**Stripe Payments Europe, Limited (Írsko):** spracovanie platieb kartou. Stripe spracúva platobné údaje ako samostatný prevádzkovateľ podľa vlastných zásad ochrany osobných údajov.',
        '**Účtovník alebo účtovná kancelária:** na vedenie účtovníctva.',
        '**Webglobe (Slovensko):** webhosting stránky {{site}} a e-mailu.',
        '**Orgány verejnej moci,** ak nám to ukladá zákon.',
      ],
      after: [
        'Ak by niektorý z príjemcov (najmä platobná brána Stripe) prenášal údaje mimo Európskeho hospodárskeho priestoru, deje sa to len so zárukami podľa kapitoly V GDPR, najmä na základe rozhodnutia Európskej komisie o primeranosti alebo štandardných zmluvných doložiek.',
      ],
    },
    {
      heading: '4. Webové stránky a cookies',
      paragraphs: [
        '**{{site}}** nepoužíva súbory cookie ani analytické či reklamné nástroje. Písma sú uložené priamo na našom serveri. Ukážkové video sa načíta zo služby YouTube až po kliknutí na tlačidlo prehrávania, v režime so zvýšenou ochranou súkromia (youtube-nocookie.com). Po spustení videa sa na prehrávanie vzťahujú podmienky spoločnosti Google.',
        '**Objednávkový formulár (platby.medovnikysona.sk) a členská sekcia s kurzom** bežia na platforme systeme.io. Tie používajú nevyhnutné súbory cookie, bez ktorých by nefungovalo prihlásenie, objednávka a platba (napríklad na udržanie prihlásenia a na ochranu platieb pred podvodmi zo strany platobnej brány Stripe). Na tieto cookies nepotrebujeme váš súhlas. Iné cookies (analytické alebo reklamné) na týchto stránkach nezapíname.',
        'Server pri každej návšteve automaticky zaznamenáva technické údaje (IP adresu, čas, prehliadač) do protokolov, ktoré slúžia na zabezpečenie prevádzky a riešenie chýb. Právny základ: oprávnený záujem (čl. 6 ods. 1 písm. f) GDPR).',
      ],
    },
    {
      heading: '5. Vaše práva',
      paragraphs: ['Podľa GDPR máte právo:'],
      items: [
        'na prístup k svojim osobným údajom,',
        'na opravu nesprávnych údajov,',
        'na vymazanie údajov, ak už nie sú potrebné alebo ak ste odvolali súhlas,',
        'na obmedzenie spracúvania,',
        'na prenosnosť údajov,',
        'namietať proti spracúvaniu na základe oprávneného záujmu,',
        'kedykoľvek odvolať súhlas, ak spracúvanie prebieha na jeho základe,',
        'podať sťažnosť dozornému orgánu: Úrad na ochranu osobných údajov Slovenskej republiky, Hraničná 12, 820 07 Bratislava 27, www.dataprotection.gov.sk.',
      ],
      after: [
        'Svoje práva uplatníte e-mailom na {{email}}. Odpovieme najneskôr do jedného mesiaca. Ak požiadate o vymazanie údajov, zrušíme aj váš prístup ku kurzu. Údaje, ktoré musíme uchovávať podľa zákona (napríklad doklady o kúpe), vymazať nemôžeme.',
        'Nerobíme automatizované rozhodovanie ani profilovanie.',
      ],
    },
    {
      heading: '6. Účinnosť',
      paragraphs: ['Tento dokument je účinný od {{effective}}. Ak ho zmeníme, aktuálne znenie nájdete vždy na tejto stránke.'],
    },
  ],
};

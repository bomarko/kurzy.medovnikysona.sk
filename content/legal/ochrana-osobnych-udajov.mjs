// Ochrana osobných údajov (privacy policy, GDPR). DRAFT: have it reviewed before relying on it.
// Same tokens as obchodne-podmienky.mjs.

export default {
  slug: 'ochrana-osobnych-udajov',
  title: 'Ochrana osobných údajov',
  description: 'Ako spracúvame osobné údaje pri predaji online kurzov na kurzy.medovnikysona.sk.',
  updated: '1. 12. 2026',
  draft: true,

  sections: [
    {
      heading: '1. Prevádzkovateľ',
      paragraphs: [
        'Prevádzkovateľom osobných údajov je {{seller}}, s miestom podnikania {{address}}, IČO: {{ico}} (ďalej len „prevádzkovateľ“ alebo „my“).',
        'V otázkach ochrany osobných údajov nás kontaktujte na {{email}} alebo na telefónnom čísle {{phone}}. Zodpovednú osobu sme nevymenovali, pretože nám to zákon neukladá.',
      ],
    },
    {
      heading: '2. Aké údaje spracúvame, prečo a ako dlho',
      paragraphs: ['Spracúvame len údaje, ktoré potrebujeme:'],
      items: [
        'Objednávka a prístup ku kurzu: meno, priezvisko, e-mailová adresa, fakturačné údaje, údaje o objednávke a o prístupe ku kurzu. Právny základ: plnenie zmluvy (čl. 6 ods. 1 písm. b) GDPR). Doba: počas trvania prístupu ku kurzu.',
        'Účtovníctvo a faktúry: údaje na faktúre. Právny základ: zákonná povinnosť (čl. 6 ods. 1 písm. c) GDPR, zákon č. 431/2002 Z. z. o účtovníctve). Doba: 10 rokov od konca roka, ktorého sa týkajú.',
        'Reklamácie a komunikácia: údaje, ktoré nám pošlete e-mailom. Právny základ: plnenie zmluvy a zákonná povinnosť pri reklamáciách, inak náš oprávnený záujem odpovedať na vaše otázky (čl. 6 ods. 1 písm. f) GDPR). Doba: kým je to potrebné na vybavenie, pri reklamáciách počas trvania nárokov.',
        'Ochrana našich práv: údaje o objednávke a prístupe. Právny základ: oprávnený záujem na preukázaní, uplatnení alebo obhajobe právnych nárokov (čl. 6 ods. 1 písm. f) GDPR). Doba: počas plynutia premlčacích lehôt.',
        'Novinky e-mailom: e-mailová adresa, len ak ste sa na odber prihlásili. Právny základ: súhlas (čl. 6 ods. 1 písm. a) GDPR), ktorý môžete kedykoľvek odvolať odkazom v každom e-maile. Doba: do odvolania súhlasu.',
      ],
      after: [
        'Platobné údaje (napríklad číslo karty) nespracúvame. Zadávate ich priamo poskytovateľovi platieb.',
      ],
    },
    {
      heading: '3. Komu údaje poskytujeme',
      paragraphs: ['Vaše údaje nepredávame. Na prevádzku kurzov využívame týchto sprostredkovateľov a príjemcov:'],
      items: [
        'ITACWT Limited (Írsko), prevádzkovateľ platformy systeme.io: objednávkový formulár, členská sekcia s kurzom, e-maily a faktúry.',
        'Poskytovatelia platieb podľa zvoleného spôsobu platby ({{payment}}), ktorí spracúvajú platbu ako samostatní prevádzkovatelia.',
        'Účtovník alebo účtovná kancelária: na vedenie účtovníctva.',
        'Webglobe (Slovensko): webhosting tejto stránky.',
        'Orgány verejnej moci, ak nám to ukladá zákon.',
      ],
      after: [
        'Niektorí sprostredkovatelia môžu údaje spracúvať aj mimo Európskej únie. V takom prípade sa to deje len so zárukami podľa GDPR, najmä na základe štandardných zmluvných doložiek Európskej komisie.',
      ],
    },
    {
      heading: '4. Táto webová stránka',
      paragraphs: [
        'Stránka {{site}} nepoužíva súbory cookie ani analytické či reklamné nástroje. Písma sú uložené priamo na našom serveri.',
        'Ukážkové video sa načíta zo služby YouTube až po kliknutí na tlačidlo prehrávania, v režime so zvýšenou ochranou súkromia (youtube-nocookie.com). Po spustení videa sa na prehrávanie vzťahujú podmienky spoločnosti Google.',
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
        'Svoje práva uplatníte e-mailom na {{email}}. Odpovieme najneskôr do jedného mesiaca.',
        'Nerobíme automatizované rozhodovanie ani profilovanie.',
      ],
    },
    {
      heading: '6. Účinnosť',
      paragraphs: ['Tento dokument je účinný od {{updated}}. Ak ho zmeníme, aktuálne znenie nájdete vždy na tejto stránke.'],
    },
  ],
};

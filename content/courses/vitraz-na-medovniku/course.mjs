// Course #2. The folder name ("vitraz-na-medovniku") is the URL:
// https://kurzy.medovnikysona.sk/vitraz-na-medovniku/
//
// Price, checkout link, video and length are NOT here: they are in config.mjs.
// Tokens filled in from config.mjs: {{price}}  {{length}}  {{email}}
// Images refer to files in ./images/ named "<name>-<width>.webp".
// Texts: TEXTY.md and HANDOFF-web.md in ~/Desktop/kurzy.medovnikysona.sk/vitraz-na-medovniku/

export default {
  order: 2,
  // Set to true to hide the course from the site while you prepare it.
  draft: false,

  title: 'Vitráž na medovníku',
  shortTitle: 'Vitráž na medovníku',
  cardText: 'Maľba gélovými farbami, tenké linky, zlaté obrysy a lesklá vitrážna vrstva. Pre tých, ktorí už vedia pokryť medovník polevou.',
  promise:
    'Ukážem vám, ako na medovníku vytvoriť vianočnú vitráž: maľovanú štetcom, alebo jednoduchšie a rýchlejšie s pečiatkou.',

  seo: {
    title: 'Vitráž na medovníku: online kurz so Soňou | Medovníky Soňa',
    description:
      'Vytvorte si so Soňou vianočnú vitráž na medovníku: maľba gélovými farbami, tenké linky z kráľovskej glazúry, zlaté obrysy a lesklá vitrážna hmota. 16 video lekcií, prístup zostáva na vašom účte.',
  },

  images: {
    hero: 'hero',
    heroAlt: 'Hotová vianočná vitráž na medovníku so sviečkami a vianočnou ružou, vedľa šesťuholníkový medovník',
    card: 'card',
    cardAlt: 'Hotová vianočná vitráž na medovníku so sviečkami a vianočnou ružou',
    og: 'og.jpg',
  },

  video: {
    overline: 'Pozrite sa',
    title: 'Ukážka z kurzu',
    poster: 'poster',
    quote: 'Ak sa to nepodarí na prvýkrát, nevadí, podarí sa na druhý.',
    photos: [
      { image: 'preview-2', alt: 'Maľovanie vitráže štetcom' },
      { image: 'preview-1', alt: 'Soňa Višňovská s hotovými medovníkmi' },
      { image: 'preview-4', alt: 'Vypĺňanie plôšok farebnou vitrážnou hmotou' },
      { image: 'preview-3', alt: 'Ťahanie vitrážnych liniek kráľovskou glazúrou' },
    ],
  },

  learn: {
    overline: 'Krok za krokom',
    title: 'Čo sa naučíte',
    items: [
      {
        title: 'Prenesenie obrázka',
        text: 'Akýkoľvek obrázok prenesiete na medovník pomocou pauzovacieho papiera alebo silikónovej pečiatky.',
      },
      {
        title: 'Paleta a štetce',
        text: 'Ako si pripraviť paletu s gélovými farbami, riediť ich vodou a ako štetec umývať a otierať, aby vám dlho vydržal.',
      },
      {
        title: 'Maľba v troch etapách',
        text: 'Najprv farebné odtiene, potom tiene a hĺbka, nakoniec drobné detaily bielou farbou.',
      },
      {
        title: 'Farebné prechody',
        text: 'Ako miešať odtiene z viacerých farieb, aby mala vitráž krásne prechody, a ako opraviť chybu čistým štetcom.',
      },
      {
        title: 'Tenké vitrážne linky',
        text: 'Pripravíte si kráľovskú glazúru s presným pomerom vody a ťaháte ňou tenké linky. Aj to, ako opraviť linku, ktorá sa nepodarí.',
      },
      {
        title: 'Zlaté linky',
        text: 'Linky natriete zlatou práškovou farbou rozriedenou vysokopercentným liehom. Môžu byť aj čierne, biele alebo strieborné.',
      },
      {
        title: 'Vitrážna hmota',
        text: 'Z glukózového sirupu a vodky si pripravíte vitrážnu hmotu. Zafarbíte ju gélovými farbami, alebo ju necháte priesvitnú.',
      },
      {
        title: 'Druhý, rýchlejší spôsob',
        text: 'S pečiatkou a farebnou vitrážnou hmotou vytvoríte vitráž jednoduchšie a rýchlejšie, aj bez maľovania.',
      },
      {
        title: 'Sušenie',
        text: 'Ako medovník nechať schnúť vodorovne, kedy bude na dotyk suchý a čo s vitrážou pri sušení nikdy nerobiť.',
      },
    ],
  },

  lessons: {
    overline: '16 lekcií',
    title: 'Obsah kurzu',
    text: 'Kliknite na lekciu a uvidíte, čo v nej nájdete.',
    modules: [
      {
        title: 'Príprava a maľovanie vitráže',
        items: [
          { title: 'Úvod: čo sa naučíte', length: '1:03', text: 'Predstavím sa vám a ukážem, akú vianočnú vitráž dnes spolu vytvoríme. Prezradím, aké dva spôsoby sa naučíte a čím sa od seba líšia. Ak sa to nepodarí na prvýkrát, nevadí, podarí sa na druhý.' },
          { title: 'Pomôcky a príprava predlohy', length: '7:45', text: 'Pozrieme sa, čo budeme potrebovať: potravinárske farby, glukózový sirup, zlatú farbu a kráľovskú glazúru. Potom si pripravíme predlohu: obrázok zrkadlovo otočíme, pripevníme naň pauzovací papier a mäkkou ceruzkou prekreslíme všetky linky. Vysvetlím vám, prečo používam papierovú lepiacu pásku a kedy je zrkadlové otočenie dôležité.' },
          { title: 'Prenesenie obrázka na medovník', length: '8:31', text: 'Ukážem vám, ako preniesť prekreslený obrázok z pauzovacieho papiera priamo na medovník. Dozviete sa, ako silno tlačiť, ako si kontrolovať linky a prečo treba myslieť na čistú hranu ruky. Na konci budete mať obrázok pripravený na maľovanie.' },
          { title: 'Farby, paleta a práca so štetcom', length: '8:11', text: 'Pripravíme si maliarsku paletu s gélovými farbami a ukážem vám, ktoré značky odporúčam. Usporiadame si pracovné miesto, vyberieme štetce a naučíte sa, ako štetec správne umývať a otierať, aby vám dlho vydržal. Dozviete sa aj, ako farby riediť vodou, aby pekne zaschli.' },
          { title: 'Prvá etapa maľby: sviečky a červené tóny', length: '11:41', text: 'Začíname maľovať prvým spôsobom. Vysvetlím vám, že maľujeme v troch etapách, a v prvej si namaľujeme základné farebné odtiene sviečok a červených kvetov. Ukážem vám, ako miešať odtiene z viacerých farieb a ako opraviť chybu čistým štetcom.' },
          { title: 'Prvá etapa maľby: zelené listy a drevo', length: '8:16', text: 'Pokračujeme zelenými listami vianočnej ruže a cezmíny, kde si vytvoríme jemné prechody od žltozelenej po tmavú zelenú. Namaľujeme aj drevo a časť okenného rámu. Práve tieto farebné prechody sú to, čo druhým spôsobom nedosiahnete.' },
          { title: 'Prvá etapa maľby: sklo, sneh a plamienky', length: '7:23', text: 'Namaľujeme pozadie ako okno so snehom v jemných šedomodrých tónoch. Dokončíme plamienky sviečok so žltou, oranžovou a kúskom červenej. Na konci lekcie máte prvú etapu maľby hotovú.' },
          { title: 'Druhá etapa: tiene a hĺbka', length: '12:28', text: 'Naznačíme si okraj obrázka a pustíme sa do druhej etapy. Tmavšími odtieňmi, ktoré namiešame, dodáme sviečkam, listom a kvetom hĺbku, aby obrázok pôsobil priestorovo. Ukážem vám, ktorým smerom ťahať štetec pri listoch.' },
          { title: 'Druhá etapa: žilkovanie, drevo a okraj', length: '9:12', text: 'Na listoch a kvetoch vytvoríme efekt žilkovania a na guľôčkach cezmíny tieň. Doladíme kresbu dreva a dokončíme okraj obrázka. Po tejto lekcii máte druhú etapu za sebou.' },
          { title: 'Tretia etapa: drobné detaily bielou', length: '15:05', text: 'V tretej etape oživíme obrázok drobnými detailmi bielou farbou, napríklad na sviečkach a cezmíne. Vysvetlím vám, prečo bielu treba dobre riediť a často umývať štetec. Ukážem vám aj prácu s bielou práškovou farbou, ktorú si rozriedime vodkou. Maľbu potom necháme poriadne vyschnúť, najlepšie cez noc.' },
        ],
      },
      {
        title: 'Linky, vitrážna hmota a dokončenie',
        items: [
          { title: 'Druhý spôsob: pečiatka a kráľovská glazúra', length: '10:22', text: 'Kým maľba schne, ukážem vám druhý spôsob prenosu obrázka: silikónovou pečiatkou a gélovou farbou. Potom si pripravíme kráľovskú glazúru na tenké linky, aj s presným pomerom glazúry a vody. Naplníme cukrárske vrecko a správne si odstrihneme špičku.' },
          { title: 'Ťahanie vitrážnych liniek', length: '12:40', text: 'Glazúrou ťaháme tenké linky, najprv na medovníku s pečiatkou a potom na namaľovanom obrázku okolo listov, sviečok a vianočnej hviezdy. Ukážem vám, ako držať vrecko, ako mať stále čistú špičku a ako opraviť linku, ktorá sa nepodarí. Dozviete sa aj, ako dlho linky schnú.' },
          { title: 'Zlaté linky', length: '7:04', text: 'Linky natrieme zlatou práškovou farbou rozriedenou vysokopercentným liehom. Vysvetlím vám, prečo nestačí obyčajný alkohol a podľa čoho spoznáte správnu hustotu. Ukážem vám aj, že linky môžete urobiť čiernou, bielou alebo striebornou.' },
          { title: 'Vitrážna hmota a farebné vypĺňanie', length: '9:33', text: 'Z glukózového sirupu a vodky si pripravíme vitrážnu hmotu. Zafarbíme ju gélovými farbami a druhým spôsobom vyplníme plôšky na medovníku s pečiatkou. Ukážem vám, koľko hmoty dať, aby boli plôšky rovné, a ako dôležité je ísť až do krajov.' },
          { title: 'Vypĺňanie maľovaného obrázka', length: '16:46', text: 'Namaľovaný obrázok vypĺňame priesvitnou vitrážnou hmotou, ktorá krásne zvýrazní farby. Ukážem vám, ako pracovať s tenším štetcom v malých plôškach a ako si kontrolovať nerovnosti pohľadom zboku. Dozviete sa aj, čo s vitrážou nikdy nerobiť pri sušení.' },
          { title: 'Dokončenie vitráže, sušenie a záver', length: '17:36', text: 'Pokojne spolu vyplníme zvyšné plôšky, až kým obrázok nie je celý pod lesklou vitrážnou vrstvou. Na konci vám poviem, ako medovník nechať schnúť vodorovne a kedy bude na dotyk suchý. A rada sa poteším, ak mi pošlete svoje práce.' },
        ],
      },
    ],
  },

  make: {
    overline: 'Vaša vianočná vitráž',
    title: 'Čo vytvoríte',
    text: 'V tomto kurze si spolu vytvoríme vianočnú vitráž na medovníku so sviečkami, vianočnou ružou a cezmínou. Naučíte sa dva spôsoby: prvý je pomalší, ale maľbou gélovými farbami vytvoríte krásne farebné prechody a hĺbku, druhý je jednoduchší a rýchlejší a vystačíte si pri ňom s pečiatkou a farebnou vitrážnou hmotou. Ukážem vám všetko od prenesenia obrázka na medovník cez maľovanie a tenké linky až po zlaté obrysy a lesklú vitrážnu vrstvu.',
    gallery: [
      { image: 'gallery-1', alt: 'Hotová vianočná vitráž na medovníku so sviečkami a vianočnou ružou' },
      { image: 'gallery-2', alt: 'Šesťuholníkový medovník s vianočnou ružou a zlatými linkami' },
      { image: 'gallery-3', alt: 'Prenesenie obrázka z pauzovacieho papiera na medovník' },
      { image: 'gallery-4', alt: 'Príprava maliarskej palety s gélovými farbami' },
      { image: 'gallery-5', alt: 'Vypĺňanie maľovaného obrázka priesvitnou vitrážnou hmotou' },
      { image: 'gallery-6', alt: 'Hotová vitráž a šesťuholník s vianočnou ružou' },
    ],
  },

  audience: {
    overline: 'Ďalší krok',
    title: 'Pre koho je kurz',
    text: 'Kurz je pre každého, kto už vie medovník pokryť bielou polevou a chce skúsiť niečo nové. Ak ste s ťahaním liniek ešte len začali, viac vám ukážem v základnom kurze zdobenia.',
    points: [
      'Pre tých, ktorí už vedia medovník pokryť bielou polevou.',
      'Pre všetkých, ktorí si chcú vyskúšať maľovanie na medovník štetcom.',
      'Aj pre tých, ktorí si na maľovanie zatiaľ netrúfajú: druhý spôsob s pečiatkou je jednoduchší a rýchlejší.',
      'Pre každého, kto sa chce učiť doma, vlastným tempom a bez stresu.',
    ],
    link: { course: 'vianocne-medovniky', text: 'Začínate? Pozrite si základný kurz zdobenia' },
  },

  needs: {
    overline: 'Príprava',
    title: 'Čo budete potrebovať',
    groups: [
      {
        title: 'Na prípravu obrázka',
        items: [
          'Upečený medovník pokrytý bielou polevou (v kurze okrúhly a šesťuholník)',
          'Predlohu obrázka',
          'Pauzovací papier a papierovú lepiacu pásku',
          'Mäkkú ceruzku (HB alebo 2B), strúhadlo a gumu',
          'Pre druhý spôsob: silikónovú pečiatku a tupovací štetec alebo hubku',
        ],
      },
      {
        title: 'Na maľovanie',
        items: [
          'Gélové potravinárske farby (napríklad Fractal, červená Sugarflair)',
          'Bielu gélovú alebo práškovú farbu',
          'Maliarsku paletu a štetce rôznych hrúbok',
          'Pohár s vodou, kuchynské utierky a špáradlá',
        ],
      },
      {
        title: 'Na linky a vitráž',
        items: [
          'Kráľovskú glazúru (hotovú zmes), vodu a pipetu',
          'Cukrárske vrecko',
          'Zlatú práškovú farbu a vysokopercentný lieh (96 %)',
          'Glukózový sirup a vodku na jeho riedenie',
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
        q: 'Musím vedieť maľovať?',
        a: 'Nie. Všetko vám ukážem krok za krokom, aj ako miešať odtiene a ako opraviť chybu čistým štetcom. A ak si na maľovanie zatiaľ netrúfate, druhý spôsob s pečiatkou a farebnou vitrážnou hmotou je jednoduchší a rýchlejší.',
      },
      {
        q: 'Zvládnem vitráž za jedno popoludnie?',
        a: 'Videá majú spolu 2 hodiny 43 minút, ale maľba musí pred ťahaním liniek poriadne vyschnúť, najlepšie cez noc. Rátajte preto s tým, že vitráž budete robiť na dvakrát.',
      },
      {
        q: 'Ako sa ku kurzu dostanem po zaplatení?',
        a: 'Hneď po zaplatení vám prídu dva e-maily. V prvom je odkaz na nastavenie hesla, v druhom potvrdenie o platbe a faktúra v PDF. Nikde sa nemusíte registrovať: prihlasovacím menom je e-mail, ktorý zadáte pri objednávke. Po prihlásení nájdete kurz na adrese kurz.medovnikysona.sk/school/course/vitraz-na-medovniku.',
      },
      {
        q: 'Už mám základný kurz. Budem mať oba kurzy v jednom účte?',
        a: 'Áno. Ak pri objednávke zadáte rovnaký e-mail ako pri prvom kurze, nový kurz sa vám pridá do účtu, ktorý už máte.',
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
        a: 'Prístup zostáva na vašom účte a môžete sa k nemu kedykoľvek vrátiť.',
      },
      {
        q: 'Môžem kurz pozerať na mobile?',
        a: 'Áno. Kurz funguje na mobile, tablete aj počítači, stačí pripojenie na internet. Pri práci je praktické mať video hneď vedľa seba, napríklad na tablete.',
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
    title: 'Vytvorme spolu vašu vitráž',
    text: 'Ukážem vám všetko od prenesenia obrázka až po lesklú vitrážnu vrstvu.',
  },
};

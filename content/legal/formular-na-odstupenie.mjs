// Vzorový formulár na odstúpenie od zmluvy (annex to the terms, point 8.3 and 13.4). DRAFT until reviewed.
// Same tokens and formatting as obchodne-podmienky.mjs. "fields" are printed as lines to fill in by hand.

export default {
  slug: 'formular-na-odstupenie',
  title: 'Formulár na odstúpenie od zmluvy',
  description: 'Vzorový formulár na odstúpenie od zmluvy o online kurze, príloha k obchodným podmienkam kurzy.medovnikysona.sk.',
  overline: 'Príloha k obchodným podmienkam',
  printable: true,
  draft: true,

  sections: [
    {
      paragraphs: [
        '(vyplňte a pošlite tento formulár len v prípade, že si želáte odstúpiť od zmluvy)',
        ['**Komu:**', '{{seller}}', '{{address}}', 'IČO: {{ico}}', 'e-mail: {{email}}'],
        'Týmto oznamujem, že odstupujem od zmluvy o poskytnutí tohto online kurzu:',
      ],
      fields: [
        'Názov kurzu',
        'Dátum objednávky',
        'Číslo objednávky (ak ho poznáte)',
        'Meno a priezvisko',
        'E-mail použitý pri objednávke',
        'Adresa (nepovinné)',
        'Dátum',
        'Podpis (len ak formulár posielate v listinnej podobe)',
      ],
    },
    {
      paragraphs: [
        '**Upozornenie:** ak ste pri objednávke výslovne súhlasili so sprístupnením kurzu ihneď po zaplatení a kurz vám bol sprístupnený, právo na odstúpenie od zmluvy ste týmto súhlasom stratili (bod 8.2 [obchodných podmienok]({{termsUrl}})). Ak máte s kurzom technický problém, napíšte nám na {{email}}, radi ho vyriešime.',
        'Odstúpenie môžete poslať aj priamo online: [Odstúpiť od zmluvy tu]({{onlineUrl}}).',
      ],
    },
  ],
};

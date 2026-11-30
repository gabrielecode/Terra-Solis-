import { Cultivar, AllocationEdition } from '../types';

export const CULTIVARS: Cultivar[] = [
  {
    id: 'nocellara',
    name: 'Nocellara del Ceresio',
    tagline: 'Raccolta precoce a mano all’alba, drupa verde e intatta',
    harvestDate: '12 Ottobre 2026',
    elevation: '420m Terrazzamenti della Collina d’Oro',
    polyphenols: 642,
    oleicAcidity: '0.14%',
    pressTemp: '23.2°C',
    flavorNotes: ['Carciofo Selvatico', 'Erba Tagliata', 'Pomodoro Verde', 'Pepe Vivace'],
    description: 'Raccolta durante i primi otto giorni di invaiatura, quando gli zuccheri sono minimi e la concentrazione di clorofilla è al suo apice. Netto, vibrante ed elettrico al palato, con una decisa chiusura pepata in gola.',
    profile: {
      bitterness: 78,
      fruitiness: 94,
      pungency: 88,
      minerality: 85,
    },
    recommendedPairing: 'A crudo su ribollite ticinesi, pane di segale ai carboni, tartare di coregone del Ceresio e formaggini freschi della Valle di Muggio.',
  },
  {
    id: 'biancolilla',
    name: 'Biancolilla dei Ronchi',
    tagline: 'Spremitura di mezza stagione, setosa e luminosa',
    harvestDate: '28 Ottobre 2026',
    elevation: '540m Pendii Solatii del Mendrisiotto',
    polyphenols: 488,
    oleicAcidity: '0.16%',
    pressTemp: '23.4°C',
    flavorNotes: ['Fiore di Mandorlo', 'Pepe Bianco', 'Mela Verde', 'Timo Spontaneo'],
    description: 'Ottenuta da olivi coltivati sui terrazzamenti calcarei più elevati, dove le notti fresche e temperate del lago rallentano la maturazione. Rara eleganza aromatica con note di mandorla fresca e finale carezzevole.',
    profile: {
      bitterness: 42,
      fruitiness: 88,
      pungency: 56,
      minerality: 90,
    },
    recommendedPairing: 'Burrata artigianale, trota lacustre al vapore, carpaccio di agrumi e vellutate autunnali di zucca e castagne.',
  },
  {
    id: 'cerasuola',
    name: 'Cerasuola Antica',
    tagline: 'Riserva tardiva da ceppi secolari su roccia viva',
    harvestDate: '14 Novembre 2026',
    elevation: '490m Costone Roccioso di Gandria',
    polyphenols: 576,
    oleicAcidity: '0.15%',
    pressTemp: '23.1°C',
    flavorNotes: ['Cicoria Selvatica', 'Foglia di Pomodoro', 'Mallo di Mandorla', 'Origano di Montagna'],
    description: 'Frutto di radici ultracentenarie che affondano nelle fratture della dolomia lacustre. Notevole struttura minerale con amaro erbaceo profondo e persistenza balsamica.',
    profile: {
      bitterness: 84,
      fruitiness: 76,
      pungency: 80,
      minerality: 92,
    },
    recommendedPairing: 'Carni brasate al Merlot del Ticino, zuppe di lenticchie, polenta concia al formaggio d’alpeggio e carciofi alla griglia.',
  },
];

export const EDITIONS: AllocationEdition[] = [
  {
    id: 'edition-cru',
    name: 'Cru Singolo Annata 2026',
    subname: 'Monocultivar Nocellara del Ceresio',
    volume: '500ml',
    price: 44,
    lotNumber: 'LOTTO 26-NOC-08',
    description: 'Bottiglia pesante in vetro ambrato scuro con sigillo in ceralacca verde oliva, numerata a mano e avvolta in carta di cotone grezzo.',
    details: 'Estratto a freddo entro 3 ore e 40 minuti dal distacco. Non filtrato, colore verde smeraldo vivo.',
    bottlesRemaining: 148,
  },
  {
    id: 'edition-duo',
    name: 'La Coppia di Cantina',
    subname: 'Due Monocultivar a Confronto',
    volume: '2 × 500ml',
    price: 82,
    lotNumber: 'LOTTO 26-DUO-14',
    description: 'Mette a confronto la sferzante vivacità della raccolta precoce con la delicatezza floreale di quota. Confezionata in lino naturale con scheda di degustazione.',
    details: 'Una bottiglia di Nocellara + una bottiglia di Biancolilla dei Ronchi.',
    bottlesRemaining: 94,
  },
  {
    id: 'edition-trio',
    name: 'Il Trittico di Raccolta',
    subname: 'Cofanetto Completo delle Tre Varietà',
    volume: '3 × 500ml',
    price: 124,
    lotNumber: 'LOTTO 26-TRI-03',
    description: 'L’intera biblioteca di raccolta in una cassa artigianale in legno di pino massello e tessuto di cotone non sbiancato.',
    details: 'Tiratura limitata a 350 cofanetti per l’annata 2026. Include il certificato ufficiale delle analisi fitochimiche.',
    bottlesRemaining: 42,
  },
];

export const STATS = [
  { label: 'ACIDITÀ LIBERA', value: '0.14%' },
  { label: 'TEMP. ESTRAZIONE', value: '23.2°C' },
  { label: 'POLIFENOLI TOTALI', value: '642 mg/kg' },
  { label: 'DALL’ALBERO AL FRANTOIO', value: '3h 40m' },
];

export const TESTIMONIALS = [
  {
    quote: 'L’amaro è terso, identico al profumo di foglie d’olivo appena spezzate sotto una pioggia di novembre. Nella distribuzione comune non esiste nulla con questa purezza vegetale.',
    author: 'Matteo Bernasconi',
    role: 'Chef Patron',
    organization: 'Ristorante ai Ronchi, Lugano',
  },
  {
    quote: 'Con 642 mg/kg di polifenoli, quest’olio armonizza una struttura fenolica vigorosa con un profilo gastronomico impeccabile. L’acidità oleica è praticamente impercettibile.',
    author: 'Chiara Moretti',
    role: 'Maestro d’Olio e Sommelier',
    organization: 'Associazione Svizzera Degustatori Olio, Bellinzona',
  },
  {
    quote: 'Un ritorno radicale all’imbottigliamento di tenuta senza compromessi. Nel finale persistente si riconoscono nettamente la roccia calcarea e il timo selvatico.',
    author: 'Luca Soldati',
    role: 'Critico Enogastronomico',
    organization: 'Gusto & Territorio della Svizzera Italiana',
  },
];

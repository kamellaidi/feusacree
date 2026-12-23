// Règles des démos : fonctions pures, testées dans logic.test.js.

export const PROJECTS = {
  assistant: 'Assistant métier',
  taxee: 'Taxee Pro',
  sevee: 'Sévée',
  locstore: "Loc'Store",
  sahla: 'Sahla',
};

/* Assistant métier : quatre traitements réels, sur des données fictives. */
export const TASKS = ['dump', 'tags', 'spec', 'stats'];

// Sauvegarde brute : trois tables reliées par des numéros, illisibles telles quelles.
export const DUMP = `[points]
71;12;1
72;14;0
73;18;1
[labels]
12;lighting
14;doors
18;extinguishers
[photos]
IMG_01;72
IMG_02;72
IMG_03;73`;

const readTables = (dump) => {
  const tables = {};
  let current;
  for (const line of dump.split('\n')) {
    const title = line.match(/^\[(.+)\]$/);
    if (title) current = tables[title[1]] = [];
    else current.push(line.split(';'));
  }
  return tables;
};

export const rebuildSheet = (dump) => {
  const { points, labels, photos } = readTables(dump);
  const names = Object.fromEntries(labels);
  return points.map(([id, label, value]) => ({
    label: names[label],
    value: value === '1' ? 'ok' : 'ko',
    photos: photos.filter(([, point]) => point === id).length,
  }));
};

export const TAGS = {
  text: '<%Client%>',
  date: "<%F('dd/MM/yyyy', DateVisite)%>",
  condition: "<%DisplayRow(Conforme=='True')%>",
};

export const FORM_JSON = `{ "fields": [
  { "name": "client", "type": "string", "required": true },
  { "name": "visit", "type": "date", "required": true },
  { "name": "result", "type": "list", "required": true },
  { "name": "picture", "type": "photo" }
] }`;

export const buildSpec = (json) =>
  JSON.parse(json).fields.map(({ name, type, required = false }) => ({ name, type, required }));

// Export brut : la même réponse écrite de plusieurs façons, et des lignes en double.
export const EXPORT = [
  [1, 'OK'], [2, 'ok'], [3, 'KO'], [4, 'Ok'], [5, 'OK'], [5, 'OK'], [6, 'n/a'],
  [7, 'ko'], [8, 'OK'], [9, 'ok'], [9, 'ok'], [10, 'N/A'], [11, 'KO'], [12, 'OK'],
];

export const cleanRows = (rows) => [...new Map(rows.map(([id, value]) => [id, value.toLowerCase()]))];

export const countValues = (rows) => {
  const counts = new Map();
  for (const [, value] of rows) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
};

/* Taxee Pro : recettes d'un service comparées au taximètre, calculs repris de l'application. */
export const SHIFT = { meter: '248,50', card: '171,50', cash: '57,00' };
const VAT_RATE = 0.1; // courses de taxi

// Montant tapé à la main, en centimes. Vide compte pour zéro, illisible rend null.
const parseCents = (text) => {
  const clean = text.replace(/\s/g, '').replace(',', '.');
  if (clean === '') return 0;
  return /^\d+(\.\d{1,2})?$/.test(clean) ? Math.round(Number(clean) * 100) : null;
};

export const readShift = (totals) => {
  const [meter, card, cash] = [totals.meter, totals.card, totals.cash].map(parseCents);
  if ([meter, card, cash].includes(null)) return { collected: null, gap: null, vat: null };
  const collected = card + cash;
  return { collected, gap: meter - collected, vat: Math.round((collected * VAT_RATE) / (1 + VAT_RATE)) };
};

/* Fiche de visite : un rapport ne sort que si tous les points sont contrôlés. */
export const POINTS = ['lighting', 'doors', 'extinguishers'];

export const readReport = (checks) => {
  const missing = POINTS.filter((p) => !checks[p]);
  const toFix = POINTS.filter((p) => checks[p] === 'ko');
  return { missing, toFix, ready: missing.length === 0 };
};

/* Loc'Store : disponibilité et prix d'une location. */
export const PRICE_PER_DAY = 70;
export const STOCK = [5, 5, 3, 3, 5, 5, 2, 0, 4, 5, 5, 5, 1, 5];

export const getAvailable = ({ from, to }) => (from === null ? 0 : Math.min(...STOCK.slice(from, to + 1)));

// Premier clic : début. Second clic plus loin : fin, si le matériel reste libre entre les deux.
export const pickDay = (range, day) => {
  const extended = { from: range.from, to: day };
  const canExtend = range.from !== null && range.from === range.to && day > range.from && getAvailable(extended) > 0;
  return canExtend ? extended : { from: day, to: day };
};

export const getTotal = ({ from, to }, quantity) => (to - from + 1) * PRICE_PER_DAY * quantity;

/* Sévée : lignes du parcours demandées par chaque annonce. */
export const CV_LINES = ['trained', 'till', 'welcome', 'english'];
export const OFFERS = {
  shop: ['trained', 'till'],
  hotel: ['welcome', 'english'],
};

export const tailorCv = (offer) =>
  [...CV_LINES].sort((a, b) => OFFERS[offer].includes(b) - OFFERS[offer].includes(a));

/* Sahla : table de l'alphabet arabizi, reprise de l'application. */
export const LETTERS = [
  { digit: '3', arabic: 'ع', word: '3lach', arabicWord: 'علاش' },
  { digit: '5', arabic: 'خ', word: '5oya', arabicWord: 'خويا' },
  { digit: '7', arabic: 'ح', word: '7lib', arabicWord: 'حليب' },
  { digit: '8', arabic: 'غ', word: '8zal', arabicWord: 'غزال' },
  { digit: '9', arabic: 'ق', word: '9ahwa', arabicWord: 'قهوة' },
];

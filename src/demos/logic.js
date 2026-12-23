// Règles des démos : fonctions pures, testées dans logic.test.js.

export const PROJECTS = {
  assistant: 'Assistant métier',
  sevee: 'Sévée',
  locstore: "Loc'Store",
  sahla: 'Sahla',
};

/* Assistant métier : trois tâches du quotidien, sur des données fictives. */
export const TASKS = ['form', 'sql', 'backup'];

export const DELAYS = [7, 15, 30];
const FILES = [
  { id: 'D-104', days: 41 },
  { id: 'D-117', days: 22 },
  { id: 'D-121', days: 16 },
  { id: 'D-130', days: 9 },
];

export const getWaiting = (days) => FILES.filter((file) => file.days > days);

export const buildQuery = (days) => `SELECT numero, jours_attente
FROM dossiers
WHERE statut = 'en attente'
  AND jours_attente > ${days}
ORDER BY jours_attente DESC;`;

export const BACKUP = {
  file: 'sauvegarde-telephone.zip',
  records: [
    { id: 'F-201', photos: 4 },
    { id: 'F-202', photos: 2 },
    { id: 'F-203', photos: 6 },
  ],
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

// Logique du devis : fonctions pures, sans React ni texte affiché.
// Les libellés sont dans i18n/locales/*/quote.json, sous les mêmes clés.

const single = (id, options) => ({ id, options, multi: false });
const multi = (id, options) => ({ id, options, multi: true });

export const NEEDS = ['site', 'app', 'tool', 'data', 'lead', 'unsure', 'hire'];

const DEADLINE = single('deadline', ['asap', 'quarter', 'later', 'flexible']);
const BUDGET = single('budget', ['under1', 'from1to3', 'from3to10', 'over10', 'unknown']);

const BRANCHES = {
  site: [
    single('siteGoal', ['showcase', 'shop', 'booking', 'redesign']),
    multi('siteReady', ['logo', 'texts', 'photos', 'domain', 'nothing']),
  ],
  app: [
    single('appPlatform', ['web', 'mobile', 'both']),
    multi('appFeatures', ['accounts', 'payment', 'calendar', 'admin', 'api', 'offline']),
  ],
  tool: [
    multi('toolPain', ['reports', 'reentry', 'forms', 'planning', 'files']),
    multi('toolStack', ['excel', 'sap', 'sql', 'daxium', 'other', 'nothing']),
  ],
  data: [
    multi('dataGoal', ['dashboard', 'connect', 'clean', 'autoReport']),
    multi('dataSource', ['excel', 'sap', 'sql', 'api', 'nothing']),
  ],
  lead: [
    single('leadPhase', ['framing', 'running', 'stuck']),
    multi('leadTeam', ['it', 'field', 'vendors', 'management']),
  ],
  unsure: [multi('unsurePain', ['time', 'visibility', 'silos', 'idea'])],
  hire: [
    single('hireRole', ['dev', 'lead', 'hybrid']),
    single('hireContract', ['permanent', 'fixed', 'freelance', 'other']),
  ],
};

// Réponses qui excluent toutes les autres dans une question à choix multiples.
const EXCLUSIVE = 'nothing';

export const getQuestions = (need) => {
  const first = single('need', NEEDS);
  if (!BRANCHES[need]) return [first];
  const common = need === 'hire' ? [DEADLINE] : [DEADLINE, BUDGET];
  return [first, ...BRANCHES[need], ...common];
};

export const toggleOption = (current = [], option) => {
  if (current.includes(option)) return current.filter((o) => o !== option);
  if (option === EXCLUSIVE) return [option];
  return [...current.filter((o) => o !== EXCLUSIVE), option];
};

export const isAnswered = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value));

// Part du parcours réellement renseignée, coordonnées comprises (jamais simulée).
export const getProgress = (answers) => {
  if (!answers.need) return 0;
  const questions = getQuestions(answers.need);
  return questions.filter((q) => isAnswered(answers[q.id])).length / (questions.length + 1);
};

/* ---------- Lecture d'une phrase libre ---------- */

const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// Du plus spécifique au plus général : la première règle qui correspond gagne.
const RULES = [
  [/\b(recrut|embauch|cdi\b|cdd\b|poste\b|hiring|recruit|job\b)/, { need: 'hire' }],
  [/\b(tableaux? de bord|dashboard|reporting|statistiques?|kpi|power ?bi|analytics)/, { need: 'data', dataGoal: ['dashboard'] }],
  [/\b(boutique|e-?commerce|vendre|vente en ligne|online (shop|store)|sell)/, { need: 'site', siteGoal: 'shop' }],
  [/\b(refonte|refaire (mon|notre|le) site|redesign)/, { need: 'site', siteGoal: 'redesign' }],
  [/\b(app(li|lication)?s? mobiles?|mobile apps?|iphone|android|ios)\b/, { need: 'app', appPlatform: 'mobile' }],
  [/\b(automatis|automat|excel|ressaisi|rapports?\b|formulaires?|daxium|logiciel|outil|spreadsheet|reports?\b)/, { need: 'tool' }],
  [/\b(appli|application|app|saas|plateforme|platform)\b/, { need: 'app' }],
  [/\b(piloter|pilotage|chef de projet|coordonner|coordination|project manage)/, { need: 'lead' }],
  [/\b(reservation|rendez-vous|booking)/, { need: 'site', siteGoal: 'booking' }],
  [/\b(sites?|vitrine|web|page|landing|website)\b/, { need: 'site' }],
];

export const readSentence = (text) => {
  const clean = normalize(text);
  const rule = RULES.find(([pattern]) => pattern.test(clean));
  return rule ? rule[1] : { need: 'unsure' };
};

/* ---------- Première analyse ---------- */

const BASE_WEIGHT = { site: 1, app: 3, tool: 2, data: 2 };
const WEIGHTS = {
  shop: 2, booking: 1, both: 2,
  accounts: 1, payment: 1, calendar: 1, admin: 1, api: 1, offline: 1,
  reports: 1, reentry: 1, forms: 1, planning: 1, files: 1,
  dashboard: 1, connect: 1, clean: 1, autoReport: 1,
};

const flat = (answers) => Object.values(answers).flat().filter(Boolean);

const getSize = (answers) => {
  const base = BASE_WEIGHT[answers.need];
  const scoping = BRANCHES[answers.need]?.[0].id;
  const detail = BRANCHES[answers.need]?.[1]?.id;
  if (!base || !(isAnswered(answers[scoping]) || isAnswered(answers[detail]))) return null;
  const score = base + flat({ a: answers[scoping], b: answers[detail] })
    .reduce((sum, option) => sum + (WEIGHTS[option] ?? 0), 0);
  if (score <= 2) return 'small';
  return score <= 4 ? 'medium' : 'large';
};

const PROJECTS_BY_ANSWER = {
  reports: 'qualiconsult', forms: 'qualiconsult', reentry: 'qualiconsult', daxium: 'qualiconsult',
  planning: 'ceeplanning',
  shop: 'locstore', booking: 'locstore', showcase: 'recipeskamel', redesign: 'portfolio',
  mobile: 'traceapp', both: 'muscletracker', web: 'dicodz',
  payment: 'locstore', accounts: 'locstore', calendar: 'ceeplanning',
  hybrid: 'qualiconsult', dev: 'locstore', lead: 'qualiconsult',
};

const TECH_BY_ANSWER = {
  site: ['React'], shop: ['Node.js', 'PostgreSQL'], booking: ['Node.js', 'PostgreSQL'],
  web: ['React', 'Node.js'], mobile: ['React Native'], both: ['React Native', 'Next.js'],
  tool: ['JavaScript', 'API REST'], forms: ['Daxium', 'Webhooks'], planning: ['Laravel'],
  sap: ['SAP HANA'], sql: ['SQL Server'], daxium: ['Daxium', 'Webhooks'],
  data: ['SQL'], dashboard: ['SAP Analytics Cloud'], api: ['API REST'],
};

// Chaque clé correspond à une phrase « à préciser ensemble » dans quote.json.
const POINTS = [
  'shop', 'booking', 'redesign', 'nothingReady', 'mobile', 'both', 'accounts', 'payment',
  'offline', 'reports', 'reentry', 'forms', 'planning', 'files', 'sap', 'daxium', 'connect',
  'dashboard', 'clean', 'stuck', 'framing', 'vendors', 'silos', 'idea', 'time', 'visibility',
  'dev', 'hybrid',
];

const unique = (list) => [...new Set(list)];

export const analyze = (answers, reference = null) => {
  if (!answers.need) return null;
  const given = flat(answers);
  const size = getSize(answers);
  const facts = isAnswered(answers.siteReady) && answers.siteReady.includes(EXCLUSIVE)
    ? [...given, 'nothingReady']
    : given;

  const warnings = [];
  if (size === 'large' && answers.deadline === 'asap') warnings.push('tightDeadline');
  if (size === 'large' && ['under1', 'from1to3'].includes(answers.budget)) warnings.push('tightBudget');

  return {
    size,
    projects: unique([reference, ...given.map((o) => PROJECTS_BY_ANSWER[o])].filter(Boolean)).slice(0, 2),
    tech: answers.need === 'hire' ? [] : unique(given.flatMap((o) => TECH_BY_ANSWER[o] ?? [])).slice(0, 5),
    points: POINTS.filter((p) => facts.includes(p)).slice(0, 3),
    warnings,
  };
};

/* ---------- Envoi ---------- */

export const validateContact = ({ name = '', email = '' }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'email';
  return errors;
};

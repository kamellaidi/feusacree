// Barème de l'estimation affichée pendant le devis, en euros : [bas, haut].
// C'est le seul fichier à modifier pour ajuster les prix.

export const BASE = {
  site: [0, 0], // le prix de départ dépend du but du site, ci-dessous
  app: [0, 0], // idem, selon l'endroit où l'application s'ouvre
  tool: [600, 1200],
  ai: [700, 1500],
  data: [500, 1000],
};

export const OPTIONS = {
  siteGoal: { showcase: [400, 900], redesign: [500, 1200], booking: [900, 1800], shop: [1500, 3500] },
  siteSize: { one: [0, 0], few: [300, 700], many: [900, 2000] },
  siteReady: { nothing: [150, 400] },
  appPlatform: { web: [2500, 5000], mobile: [3500, 7000], both: [5000, 10000] },
  appFeatures: {
    accounts: [400, 900], payment: [500, 1200], calendar: [500, 1200],
    admin: [600, 1500], api: [500, 1500], offline: [800, 2000],
  },
  toolPain: {
    books: [500, 1300], reports: [400, 900], reentry: [400, 1000],
    forms: [500, 1200], planning: [700, 1600], files: [400, 900],
  },
  toolStack: { erp: [300, 1000], sql: [200, 500], nothing: [200, 500] },
  aiTask: {
    answer: [400, 1000], sort: [400, 1000], write: [300, 800], search: [600, 1500], chain: [900, 2200],
  },
  aiData: { internal: [200, 500], personal: [300, 800] },
  dataGoal: { dashboard: [400, 1000], connect: [500, 1400], clean: [300, 900], autoReport: [300, 800] },
  dataSource: { erp: [300, 900], sql: [100, 300], api: [200, 600] },
};

import { portfolioProject } from './portfolio';
import { locstoreProject } from './locstore';
import { muscletrackerProject } from './muscletracker';
import { dicodzProject } from './dicodz';
import { traceAppProject } from './traceapp';
import { qualiconsultProject } from './qualiconsult';
import { ceePlanningProject } from './ceeplanning';
import { recipesKamelProject } from './recipesKamel';
import { dubaiHomeProject } from './dubaihome';

// `id` sert de clé pour la description traduite (projects.json) et pour l'analyse
// du devis (quote/flow.js). `need` pré-remplit une demande similaire.
export const projects = [
  { id: 'locstore', need: { need: 'site', siteGoal: 'shop' }, ...locstoreProject },
  { id: 'dubaihome', need: { need: 'app', appPlatform: 'web' }, ...dubaiHomeProject },
  { id: 'recipeskamel', need: { need: 'site', siteGoal: 'showcase' }, ...recipesKamelProject },
  { id: 'qualiconsult', need: { need: 'tool', toolPain: ['reports'] }, ...qualiconsultProject },
  { id: 'ceeplanning', need: { need: 'tool', toolPain: ['planning'] }, ...ceePlanningProject },
  { id: 'muscletracker', need: { need: 'app', appPlatform: 'both' }, ...muscletrackerProject },
  { id: 'traceapp', need: { need: 'app', appPlatform: 'mobile' }, ...traceAppProject },
  { id: 'dicodz', need: { need: 'app', appPlatform: 'web' }, ...dicodzProject },
  { id: 'portfolio', need: { need: 'site', siteGoal: 'redesign' }, ...portfolioProject },
];

export const getProject = (id) => projects.find((project) => project.id === id);

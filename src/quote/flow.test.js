import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  NEEDS, analyze, getProgress, getQuestions, readSentence, toggleOption, validateContact,
} from './flow.js';

const load = (lng) =>
  JSON.parse(readFileSync(new URL(`../i18n/locales/${lng}/quote.json`, import.meta.url)));

test('chaque question et option a un libellé en français et en anglais', () => {
  for (const lng of ['fr', 'en']) {
    const { questions } = load(lng);
    for (const need of NEEDS) {
      for (const q of getQuestions(need)) {
        assert.ok(questions[q.id]?.label, `${lng} ${q.id}`);
        for (const o of q.options) assert.ok(questions[q.id].options[o], `${lng} ${q.id}.${o}`);
      }
    }
  }
});

test("chaque point, alerte et projet cité par l'analyse a un libellé", () => {
  const { analysis } = load('fr');
  const { items } = JSON.parse(readFileSync(new URL('../i18n/locales/fr/demos.json', import.meta.url)));
  for (const need of NEEDS) {
    for (const q of getQuestions(need)) {
      for (const o of q.options) {
        const a = analyze({ need, [q.id]: q.multi ? [o] : o, ...(q.id === 'need' && { need: o }) });
        a.points.forEach((p) => assert.ok(analysis.points[p], p));
        a.projects.forEach((p) => assert.ok(items[p], p));
      }
    }
  }
});

test('un recruteur ne voit jamais la question du budget', () => {
  assert.ok(!getQuestions('hire').some((q) => q.id === 'budget'));
  assert.ok(getQuestions('site').some((q) => q.id === 'budget'));
});

test('« rien » exclut les autres choix, et inversement', () => {
  assert.deepEqual(toggleOption(['logo', 'texts'], 'nothing'), ['nothing']);
  assert.deepEqual(toggleOption(['nothing'], 'logo'), ['logo']);
  assert.deepEqual(toggleOption(['logo'], 'logo'), []);
});

test('la phrase libre est orientée vers le bon besoin', () => {
  const cases = {
    'Je veux une boutique en ligne': 'site',
    'Refonte de mon site vitrine': 'site',
    'une appli mobile pour mes clients': 'app',
    'Automatiser nos rapports Excel': 'tool',
    'Un tableau de bord SAP': 'data',
    'Nous recrutons un développeur': 'hire',
    'Je cherche un chef de projet': 'lead',
    'Placer un agent IA dans mon service client': 'ai',
    'Passer nos fiches papier au numérique': 'tool',
    'J’ai une idée à lancer': 'unsure',
    'Un site pour mon agent immobilier': 'site',
    'bonjour': 'unsure',
    'an online store': 'site',
  };
  for (const [text, need] of Object.entries(cases)) assert.equal(readSentence(text).need, need, text);
});

test("l'ampleur attend une vraie réponse puis grandit avec le périmètre", () => {
  assert.equal(analyze({ need: 'site' }).size, null);
  assert.equal(analyze({ need: 'site', siteGoal: 'showcase' }).size, 'small');
  assert.equal(analyze({ need: 'site', siteGoal: 'shop' }).size, 'medium');
  const big = { need: 'app', appPlatform: 'both', appFeatures: ['payment'] };
  assert.equal(analyze(big).size, 'large');
  assert.deepEqual(analyze({ ...big, deadline: 'asap', budget: 'under1' }).warnings, ['tightDeadline', 'tightBudget']);
});

test('le projet choisi comme référence passe en premier', () => {
  assert.equal(analyze({ need: 'app', appPlatform: 'web' }, 'locstore').projects[0], 'locstore');
});

test('la progression ne compte que les réponses données', () => {
  assert.equal(getProgress({}), 0);
  assert.equal(getProgress({ need: 'site' }), 1 / 6);
  assert.equal(getProgress({ need: 'site', siteReady: [] }), 1 / 6);
});

test('les coordonnées sont vérifiées', () => {
  assert.deepEqual(validateContact({ name: ' ', email: 'a@b' }), { name: 'name', email: 'email' });
  assert.deepEqual(validateContact({ name: 'A', email: 'a@b.fr' }), {});
});

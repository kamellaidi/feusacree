import test from 'node:test';
import assert from 'node:assert/strict';
import { DELAYS, buildQuery, getAvailable, getTotal, getWaiting, pickDay, readReport, tailorCv } from './logic.js';

test('le rapport reste bloqué tant qu’un point manque', () => {
  assert.deepEqual(readReport({ lighting: 'ok', doors: 'ko' }), {
    missing: ['extinguishers'], toFix: ['doors'], ready: false,
  });
  assert.equal(readReport({ lighting: 'ok', doors: 'ko', extinguishers: 'ok' }).ready, true);
});

test('une location ne traverse jamais un jour complet', () => {
  const start = pickDay({ from: null, to: null }, 1);
  assert.deepEqual(pickDay(start, 3), { from: 1, to: 3 });
  assert.deepEqual(pickDay(start, 8), { from: 8, to: 8 });
  assert.deepEqual(pickDay({ from: 1, to: 3 }, 4), { from: 4, to: 4 });
});

test('le stock est celui du jour le plus chargé, le prix compte tous les jours', () => {
  assert.equal(getAvailable({ from: 0, to: 3 }), 3);
  assert.equal(getAvailable({ from: null, to: null }), 0);
  assert.equal(getTotal({ from: 0, to: 3 }, 2), 560);
});

test('le CV met en premier ce que l’annonce demande, sans rien ajouter', () => {
  assert.deepEqual(tailorCv('hotel'), ['welcome', 'english', 'trained', 'till']);
  assert.deepEqual(tailorCv('shop'), ['trained', 'till', 'welcome', 'english']);
});

test('la requête affichée et le résultat suivent le même délai', () => {
  assert.deepEqual(DELAYS.map((d) => getWaiting(d).length), [4, 3, 1]);
  assert.ok(buildQuery(15).includes('jours_attente > 15'));
});

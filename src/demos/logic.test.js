import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DUMP, EXPORT, FORM_JSON, SHIFT, buildSpec, cleanRows, countValues, getAvailable, getTotal, pickDay, readReport, readShift, rebuildSheet, tailorCv,
} from './logic.js';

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

test('la sauvegarde redonne une fiche complète : libellés, réponses, photos', () => {
  assert.deepEqual(rebuildSheet(DUMP), [
    { label: 'lighting', value: 'ok', photos: 0 },
    { label: 'doors', value: 'ko', photos: 2 },
    { label: 'extinguishers', value: 'ok', photos: 1 },
  ]);
});

test('le cahier des charges reprend chaque champ du JSON', () => {
  const spec = buildSpec(FORM_JSON);
  assert.equal(spec.length, 4);
  assert.deepEqual(spec[3], { name: 'picture', type: 'photo', required: false });
});

test('le nettoyage retire les doublons et unifie les réponses', () => {
  assert.equal(countValues(EXPORT).length, 7);
  assert.deepEqual(countValues(cleanRows(EXPORT)), [['ok', 7], ['ko', 3], ['n/a', 2]]);
});

test('la fin de service annonce l’écart avec le taximètre et la TVA comprise', () => {
  assert.deepEqual(readShift(SHIFT), { collected: 22850, gap: 2000, vat: 2077 });
  assert.equal(readShift({ ...SHIFT, cash: '77' }).gap, 0);
  assert.equal(readShift({ ...SHIFT, cash: '100.5' }).gap, -2350);
  assert.equal(readShift({ ...SHIFT, cash: '' }).gap, 7700);
  assert.equal(readShift({ ...SHIFT, cash: '7a' }).gap, null);
});

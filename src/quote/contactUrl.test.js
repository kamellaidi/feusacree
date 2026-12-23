import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanUrl } from './contactUrl.js';

test("l'adresse d'envoi est lue même collée avec des chevrons ou des espaces", () => {
  const url = 'https://formspree.io/f/xxxxxxxx';
  assert.equal(cleanUrl(url), url);
  assert.equal(cleanUrl(` <${url}>\n`), url);
  assert.equal(cleanUrl(undefined), '');
});

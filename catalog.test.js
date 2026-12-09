import test from 'node:test';
import assert from 'node:assert/strict';
import { products, filterProducts, formatPrice } from './catalog.js';

test('filters the catalogue by instrument category', () => {
  assert.deepEqual(filterProducts(products, 'Keys').map((product) => product.id), ['keys']);
});

test('searches across instrument names and descriptions without case sensitivity', () => {
  assert.deepEqual(filterProducts(products, 'All', 'SUNDAY').map((product) => product.id), ['acoustic']);
});

test('returns no products when category and search do not match', () => {
  assert.deepEqual(filterProducts(products, 'Guitars', 'violin'), []);
});

test('formats prices in Indian rupees', () => {
  assert.equal(formatPrice(24500), '₹24,500');
});

import assert from 'node:assert/strict'
import test from 'node:test'
import { getCartVariantId, normalizeGuestCartQuantity } from '../src/utils/cart.js'

test('floors fractional quantities to a whole item', () => {
  assert.equal(normalizeGuestCartQuantity(2.8), 2)
})

test('keeps guest-cart quantities between one and ten', () => {
  assert.equal(normalizeGuestCartQuantity(0), 1)
  assert.equal(normalizeGuestCartQuantity(-4), 1)
  assert.equal(normalizeGuestCartQuantity(14), 10)
})

test('uses one item for non-numeric quantities', () => {
  assert.equal(normalizeGuestCartQuantity('not-a-number'), 1)
  assert.equal(normalizeGuestCartQuantity(Number.NaN), 1)
})

test('resolves cart variant IDs from strings or variant objects', () => {
  assert.equal(getCartVariantId('variant-123'), 'variant-123')
  assert.equal(getCartVariantId({ id: 'variant-456' }), 'variant-456')
  assert.equal(getCartVariantId({ variant_id: 'variant-789' }), 'variant-789')
})

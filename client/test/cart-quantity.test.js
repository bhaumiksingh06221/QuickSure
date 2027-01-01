import assert from 'node:assert/strict'
import test from 'node:test'
import { addGuestCartQuantity, getCartVariantId, normalizeGuestCartQuantity, parseGuestCartItems } from '../src/utils/cart.js'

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

test('restores persisted guest carts only when the stored JSON is an array', () => {
  const items = [{ id: 'guest-1', quantity: 2 }]
  assert.deepEqual(parseGuestCartItems(JSON.stringify(items)), items)
  assert.deepEqual(parseGuestCartItems('{"quantity":2}'), [])
  assert.deepEqual(parseGuestCartItems('not-json'), [])
  assert.deepEqual(parseGuestCartItems(null), [])
})

test('recalculates a guest-cart item total when adding to an existing item', () => {
  const item = { unit_price: 12.5, quantity: 2, total_price: 25 }
  assert.deepEqual(addGuestCartQuantity(item, 3), {
    unit_price: 12.5,
    quantity: 5,
    total_price: 62.5,
  })
})

test('caps duplicate guest-cart additions and recalculates the capped total', () => {
  const item = { unit_price: 8, quantity: 9, total_price: 72 }
  assert.deepEqual(addGuestCartQuantity(item, 4), {
    unit_price: 8,
    quantity: 10,
    total_price: 80,
  })
})

test('normalizes a stored string quantity before adding more items', () => {
  const item = { unit_price: 8, quantity: '2', total_price: 16 }
  assert.deepEqual(addGuestCartQuantity(item, 3), {
    unit_price: 8,
    quantity: 5,
    total_price: 40,
  })
})

test('resolves cart variant IDs from strings or variant objects', () => {
  assert.equal(getCartVariantId('variant-123'), 'variant-123')
  assert.equal(getCartVariantId({ id: 'variant-456' }), 'variant-456')
  assert.equal(getCartVariantId({ variant_id: 'variant-789' }), 'variant-789')
})

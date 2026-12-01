import assert from 'node:assert/strict'
import test from 'node:test'
import { formatDate, formatDateTime } from '../src/utils/formatters.js'

test('formatDate returns N/A for missing and invalid dates', () => {
  assert.equal(formatDate(''), 'N/A')
  assert.equal(formatDate('not-a-date'), 'N/A')
})

test('formatDateTime returns N/A for missing and invalid dates', () => {
  assert.equal(formatDateTime(null), 'N/A')
  assert.equal(formatDateTime('not-a-date'), 'N/A')
})

test('formatters return readable output for valid date strings', () => {
  assert.notEqual(formatDate('2026-12-01T12:00:00.000Z'), 'N/A')
  assert.notEqual(formatDateTime('2026-12-01T12:00:00.000Z'), 'N/A')
})

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { menuData } from '../lib/menu.js'

test('menu has the three sections shown as tabs', () => {
  assert.deepEqual(Object.keys(menuData), ['Espresso Bar', 'Pour Over', 'Food'])
})

test('every item has a name, description, and Rp price', () => {
  const names = []
  for (const items of Object.values(menuData)) {
    assert.ok(items.length > 0)
    for (const item of items) {
      assert.ok(item.name && item.desc, JSON.stringify(item))
      assert.match(item.price, /^Rp \d+k$/)
      names.push(item.name)
    }
  }
  assert.equal(new Set(names).size, names.length)
})

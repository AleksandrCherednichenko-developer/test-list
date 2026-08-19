import assert from 'node:assert/strict'
import test from 'node:test'

import { filterUsers } from '../src/domain/filterUsers.js'

const users = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'admin',
    status: 'active',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'viewer',
    status: 'inactive',
  },
]

const searchableFields = [
  ['name', 'ALICE', [1]],
  ['email', ' bob@EXAMPLE.com ', [2]],
  ['role', 'view', [2]],
  ['status', 'inac', [2]],
]

for (const [field, query, expectedIds] of searchableFields) {
  test(`filterUsers searches the ${field} field`, () => {
    const result = filterUsers(users, query)

    assert.deepEqual(result.map(({ id }) => id), expectedIds)
  })
}

test('filterUsers returns every user for an empty query', () => {
  assert.deepEqual(filterUsers(users, '   '), users)
})

test('filterUsers returns an empty array when no user matches', () => {
  assert.deepEqual(filterUsers(users, 'missing'), [])
})

test('filterUsers applies the same partial-match rule to every field', () => {
  const result = filterUsers(users, 'active')

  assert.deepEqual(result.map(({ id }) => id), [1, 2])
})

test('filterUsers does not mutate the source collection', () => {
  const snapshot = structuredClone(users)

  filterUsers(users, 'alice')

  assert.deepEqual(users, snapshot)
})

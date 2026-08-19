import assert from 'node:assert/strict'
import test from 'node:test'

import { useUsers } from '../src/composables/useUsers.js'

function createDeferred() {
  let resolve
  let reject
  const promise = new Promise((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })

  return { promise, resolve, reject }
}

test('loadUsers exposes loading and stores a successful response', async () => {
  const request = createDeferred()
  const state = useUsers(() => request.promise)

  const loadingPromise = state.loadUsers()

  assert.equal(state.isLoading.value, true)
  assert.equal(state.error.value, null)

  const response = [{ id: 1, name: 'Alice' }]
  request.resolve(response)
  await loadingPromise

  assert.equal(state.isLoading.value, false)
  assert.deepEqual(state.users.value, response)
})

test('loadUsers exposes a failed request without throwing into the view', async () => {
  const state = useUsers(() => Promise.reject(new Error('Failed to load users')))

  await state.loadUsers()

  assert.equal(state.isLoading.value, false)
  assert.deepEqual(state.users.value, [])
  assert.equal(state.error.value, 'Failed to load users')
})

test('loadUsers clears the previous error after a successful retry', async () => {
  let attempt = 0
  const state = useUsers(() => {
    attempt += 1

    return attempt === 1
      ? Promise.reject(new Error('Temporary failure'))
      : Promise.resolve([{ id: 2, name: 'Bob' }])
  })

  await state.loadUsers()
  await state.loadUsers()

  assert.equal(state.error.value, null)
  assert.deepEqual(state.users.value, [{ id: 2, name: 'Bob' }])
})

test('loadUsers uses a safe message for non-Error rejections', async () => {
  const state = useUsers(() => Promise.reject('network unavailable'))

  await state.loadUsers()

  assert.equal(state.error.value, 'Unable to load users. Please try again.')
})

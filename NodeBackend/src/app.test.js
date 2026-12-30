import assert from 'node:assert/strict'
import { test } from 'node:test'
import app from './app.js'

test('GET /api reports that the backend is operational', async () => {
  const server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))

  try {
    const { port } = server.address()
    const response = await fetch(`http://127.0.0.1:${port}/api`)

    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { status: 'ok' })
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()))
    })
  }
})

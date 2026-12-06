import assert from 'node:assert/strict'
import { once } from 'node:events'
import { after, before, test } from 'node:test'

import app from '../src/app.js'

let server
let baseUrl

before(async () => {
  server = app.listen(0, '127.0.0.1')

  await once(server, 'listening')

  baseUrl = `http://127.0.0.1:${server.address().port}`
})

after(async () => {
  if (!server) return

  await new Promise((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve())
  })
})

test('GET returns contacts', async () => {
  const response = await fetch(`${baseUrl}/api/contacts`)
  const contacts = await response.json()

  assert.equal(response.status, 200)
  assert.ok(Array.isArray(contacts))
  assert.ok(contacts.length > 0)
})

test('POST creates a contact', async () => {
  const response = await fetch(`${baseUrl}/api/contacts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fullName: 'Test Contact',
      company: 'Test Company',
      email: 'test@example.com',
      status: 'new',
    }),
  })

  const contact = await response.json()

  assert.equal(response.status, 201)
  assert.equal(contact.fullName, 'Test Contact')
  assert.ok(Number.isInteger(contact.id))
})

test('PATCH updates a contact', async () => {
  const response = await fetch(`${baseUrl}/api/contacts/1`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      status: 'inactive',
    }),
  })

  const contact = await response.json()

  assert.equal(response.status, 200)
  assert.equal(contact.id, 1)
  assert.equal(contact.status, 'inactive')
})

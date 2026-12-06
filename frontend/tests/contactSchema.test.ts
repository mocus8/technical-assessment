import { expect, test } from 'vitest'

import { contactSchema } from '../src/schemas/contactSchema'

const validContact = {
  fullName: 'Уолтер Уайт',
  company: 'A1A Car Wash',
  email: 'walter@example.com',
  status: 'active',
}

test('Rejects empty full name', () => {
  const result = contactSchema.safeParse({
    ...validContact,
    fullName: '',
  })

  expect(result.success).toBe(false)
})

test('Rejects invalid email', () => {
  const result = contactSchema.safeParse({
    ...validContact,
    email: 'invalid-email',
  })

  expect(result.success).toBe(false)
})

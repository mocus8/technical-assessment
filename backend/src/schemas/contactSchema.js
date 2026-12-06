import { z } from 'zod'

import { CONTACT_STATUSES } from '../../../shared/contactStatuses.mts'

export const contactSchema = z.object({
  fullName: z.string().trim().min(1, 'Введите ФИО'),
  company: z.string().trim().min(1, 'Введите компанию'),
  email: z.string().trim().refine(
    value => value === '' || z.email().safeParse(value).success,
    'Некорректный email'
  ),
  status: z.enum(CONTACT_STATUSES),
})

export const createContactSchema = contactSchema.extend({
  email: contactSchema.shape.email.default(''),
})

export const updateContactSchema = contactSchema.partial()

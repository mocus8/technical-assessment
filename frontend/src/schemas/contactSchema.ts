import { z } from 'zod'
import { CONTACT_STATUSES } from '../types/contact'

export const contactSchema = z.object({
  fullName: z.string().trim().min(1, 'Введите ФИО'),
  company: z.string().trim().min(1, 'Введите компанию'),
  email: z.string().trim().refine(
    value => value === '' || z.email().safeParse(value).success,
    'Некорректный email'
  ),
  status: z.enum(CONTACT_STATUSES),
})

export const contactDraftSchema = z.object({
    fullName: z.string(),
    company: z.string(),
    email: z.string(),
    status: z.enum(CONTACT_STATUSES),
  })

export type ContactFormData = z.infer<typeof contactSchema>
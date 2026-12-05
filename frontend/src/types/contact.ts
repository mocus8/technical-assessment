export const CONTACT_STATUSES = [
  'new',
  'active',
  'inactive',
  'pending',
  'archived',
  'blocked',
  'verified',
  'potential',
  'lost',
] as const

export type ContactStatus = typeof CONTACT_STATUSES[number]

export type Contact = {
  id: number
  fullName: string
  company: string
  email: string
  status: ContactStatus
  createdAt: string
}
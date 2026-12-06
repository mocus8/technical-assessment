import { CONTACT_STATUSES } from '../../../shared/contactStatuses.mts'

export { CONTACT_STATUSES }

export type ContactStatus = typeof CONTACT_STATUSES[number]

export type Contact = {
  id: number
  fullName: string
  company: string
  email: string
  status: ContactStatus
  createdAt: string
}
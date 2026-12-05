import type { Contact } from './contact'

export type SortField = Exclude<keyof Contact, 'id' | 'email'>
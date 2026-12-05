import type { Contact } from '../types/contact'

export const mockContacts: Contact[] = [
  {
    id: 1,
    fullName: 'Иван Иванов',
    company: 'ООО Вектор',
    email: 'ivan@example.com',
    status: 'new',
    createdAt: '2026-12-05',
  },
  {
    id: 2,
    fullName: 'Алексей Петров',
    company: 'ООО Альфа',
    email: 'alex@example.com',
    status: 'active',
    createdAt: '2026-12-04',
  },
  {
    id: 3,
    fullName: 'Анна Смирнова',
    company: 'ООО Вектор',
    email: '',
    status: 'inactive',
    createdAt: '2026-12-03',
  },
]
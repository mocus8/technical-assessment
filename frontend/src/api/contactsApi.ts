import type { ContactFormData } from '../schemas/contactSchema'
import type { Contact } from '../types/contact'

export async function getContacts(): Promise<Contact[]> {
  const response = await fetch('/api/contacts')

  if (!response.ok) {
    throw new Error('Не удалось загрузить контакты')
  }

  return response.json()
}

export async function createContact(data: ContactFormData): Promise<Contact> {
  const response = await fetch('/api/contacts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Не удалось создать контакт')
  }

  return response.json()
}

export async function updateContact(
  id: number,
  data: ContactFormData
): Promise<Contact> {
  const response = await fetch(`/api/contacts/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Не удалось обновить контакт')
  }

  return response.json()
}

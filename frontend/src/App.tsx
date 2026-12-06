import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

import { createContact, getContacts, updateContact } from './api/contactsApi'
import ContactCard from './components/ContactCard'
import StatusSelect from './components/StatusSelect'
import type { ContactFormData } from './schemas/contactSchema'
import type { Contact, ContactStatus } from './types/contact'
import type { SortField } from './types/sortField'
import './App.css'

function getContactIdFromUrl(): number | 'new' | null {
  const params = new URLSearchParams(window.location.search)
  const id = params.get('id')

  if (id === 'new') return 'new'

  if (id === null || !/^\d+$/.test(id)) return null

  const numericId = Number(id)
  return Number.isSafeInteger(numericId) && numericId > 0 ? numericId : null
}

function App() {
  const [selectedId, setSelectedId] = useState<number | 'new' | null>(getContactIdFromUrl)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ContactStatus | ''>('')
  const [sortField, setSortField] = useState<SortField>('createdAt')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  const queryClient = useQueryClient()

  const { data: contacts = [], isPending, isError } = useQuery({
    queryKey: ['contacts'],
    queryFn: getContacts,
  })

  const saveMutation = useMutation({
    mutationFn: ({ id, data }: {
      id: number | 'new'
      data: ContactFormData
    }) => {
      return id === 'new'
        ? createContact(data)
        : updateContact(id, data)
    },

    onSuccess: (savedContact) => {
      queryClient.setQueryData<Contact[]>(['contacts'], (current = []) => {
        const exists = current.some(contact => contact.id === savedContact.id)

        return exists
          ? current.map(contact =>
              contact.id === savedContact.id ? savedContact : contact
            )
          : [...current, savedContact]
      })
    },
  })

  useEffect(() => {
    function handlePopState() {
      setSelectedId(getContactIdFromUrl())
    }

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDirection(current => current === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  function openContact(id: number | 'new') {
    if (selectedId === id) return

    const url = new URL(window.location.href)
    url.searchParams.set('id', String(id))

    if (selectedId !== null) {
      window.history.replaceState(null, '', url)
    } else {
      window.history.pushState(null, '', url)
    }

    setSelectedId(id)
  }

  async function handleSave(data: ContactFormData) {
    if (selectedId === null) return

    const savedContact = await saveMutation.mutateAsync({
      id: selectedId,
      data,
    })

    if (selectedId === 'new' && getContactIdFromUrl() === 'new') {
      openContact(savedContact.id)
    }
  }

  const selectedContact = contacts.find(contact => contact.id === selectedId)
  const searchTerm = search.trim().toLowerCase()

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = [contact.fullName, contact.company, contact.email]
      .some(value => value.toLowerCase().includes(searchTerm))

    const matchesStatus =
      statusFilter === '' || contact.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const sortedContacts = [...filteredContacts].sort((a, b) => {
    const result = a[sortField].localeCompare(b[sortField], 'ru')

    return sortDirection === 'asc' ? result : -result
  })

  return (
    <main className="contacts-page">
      <header className="page-header">
        <h1>Реестр контактов</h1>
        <button type="button" onClick={() => openContact('new')}>
          Добавить контакт
        </button>
      </header>

      <div className="contacts-layout">
        <section className="contacts-list">
          <div className="contacts-filters">
            <input
              type="search"
              placeholder="Поиск по контактам"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {isPending && <p>Загрузка контактов...</p>}
          {isError && <p>Не удалось загрузить контакты</p>}

          <table className="contacts-table">
            <thead>
              <tr>
                <th>№</th>

                <th>
                  <button
                    type="button"
                    className="sort-button"
                    onClick={() => handleSort('fullName')}
                  >
                    <span>Имя</span>
                    <span className={`sort-arrow ${sortField === 'fullName' ? sortDirection : ''}`} />
                  </button>
                </th>

                <th>
                  <button
                    type="button"
                    className="sort-button"
                    onClick={() => handleSort('company')}
                  >
                    <span>Компания</span>
                    <span className={`sort-arrow ${sortField === 'company' ? sortDirection : ''}`} />
                  </button>
                </th>

                <th>
                  <div className="column-header">
                    <button
                      type="button"
                      className="sort-button"
                      onClick={() => handleSort('status')}
                    >
                      <span>Статус</span>
                      <span className={`sort-arrow ${sortField === 'status' ? sortDirection : ''}`} />
                    </button>

                    <StatusSelect
                      value={statusFilter}
                      onChange={setStatusFilter}
                    />
                  </div>
                </th>

                <th>
                  <button
                    type="button"
                    className="sort-button"
                    onClick={() => handleSort('createdAt')}
                  >
                    <span>Дата создания</span>
                    <span className={`sort-arrow ${sortField === 'createdAt' ? sortDirection : ''}`} />
                  </button>
                </th>
              </tr>
            </thead>

            <tbody>
              {sortedContacts.map((contact, index) => (
                <tr
                  key={contact.id}
                  className={selectedContact?.id === contact.id ? 'selected-row' : ''}
                  onClick={() => openContact(contact.id)}
                >
                  <td>{index + 1}</td>
                  <td>{contact.fullName}</td>
                  <td>{contact.company}</td>
                  <td>{contact.status}</td>
                  <td>{contact.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <ContactCard
          selectedContact={selectedContact}
          isCreating={selectedId === 'new'}
          onSave={handleSave}
        />
      </div>
    </main>
  )
}

export default App

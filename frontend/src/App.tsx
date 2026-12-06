import './App.css'
import { mockContacts } from './data/mockContacts'
import { useState, useEffect } from 'react'
import type { Contact, ContactStatus } from './types/contact'
import type { SortField } from './types/sortField'
import type { ContactFormData } from './schemas/contactSchema'
import StatusSelect from './components/StatusSelect'
import ContactCard from './components/ContactCard'

function getContactIdFromUrl(): number | 'new' | null {
  const params = new URLSearchParams(window.location.search)
  const id = params.get('id')

  if (id === 'new') return 'new'

  return id === null ? null : Number(id)
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>(mockContacts)

  const [selectedId, setSelectedId] = useState<number | 'new' | null>(getContactIdFromUrl)
  const selectedContact = contacts.find(contact => contact.id === selectedId)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ContactStatus | ''>('')
  const [sortField, setSortField] = useState<SortField>('createdAt')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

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
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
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

  function handleSave(data: ContactFormData) {
    if (selectedId === 'new') {
      const newContact: Contact = {
        ...data,
        id: Math.max(0, ...contacts.map(contact => contact.id)) + 1,
        createdAt: new Date().toISOString().slice(0, 10),
      }
  
      setContacts(current => [...current, newContact])
      openContact(newContact.id)
    } else {
      setContacts(current => current.map(contact =>
        contact.id === selectedId
          ? { ...contact, ...data }
          : contact
      ))
    }
  }

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch = contact.fullName
      .toLowerCase()
      .includes(search.toLowerCase())
  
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
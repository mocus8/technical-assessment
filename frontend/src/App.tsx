import './App.css'
import { mockContacts } from './data/mockContacts'
import { useState } from 'react'
import type { Contact, ContactStatus } from './types/contact'
import type { SortField } from './types/sortField'
import StatusSelect from './components/StatusSelect'

function App() {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ContactStatus | ''>('')
  const [sortField, setSortField] = useState<SortField>('createdAt')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const filteredContacts = mockContacts.filter((contact) => {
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
        <button type="button">Добавить контакт</button>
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
                onClick={() => setSelectedContact(contact)}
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

        <aside className="contact-card">
          <h2>Карточка контакта</h2>

          <div className="card-content">
            {selectedContact ? (
              <div className="contact-info">
                <p>ФИО: {selectedContact.fullName}</p>
                <p>Компания: {selectedContact.company}</p>
                <p>Email: {selectedContact.email}</p>
                <p>Статус: {selectedContact.status}</p>
              </div>
            ) : (
              <p className="card-placeholder">
                Выберите контакт из таблицы
              </p>
            )}

            <div className="contact-avatar">
              <svg
                viewBox="0 0 24 24"
                fill="white"
                aria-hidden="true"
              >
                <circle cx="12" cy="7" r="5" />
                <path d="M3 22v-2a9 9 0 0 1 18 0v2z" />
              </svg>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default App
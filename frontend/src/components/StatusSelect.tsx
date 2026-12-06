import { useState } from 'react'
import { CONTACT_STATUSES } from '../types/contact'
import type { ContactStatus } from '../types/contact'

type StatusSelectProps = {
  readonly value: ContactStatus | ''
  readonly showAll?: boolean
  readonly onChange: (value: ContactStatus | '') => void
}

function StatusSelect({ value, showAll = true, onChange }: StatusSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filteredStatuses = CONTACT_STATUSES.filter(status =>
    status.toLowerCase().includes(search.toLowerCase())
  )

  function handleSelect(status: ContactStatus | '') {
    onChange(status)
    setIsOpen(false)
    setSearch('')
  }

  return (
    <div className="status-select">
      <button
        type="button"
        className="status-pill"
        onClick={() => {
          setIsOpen(!isOpen)
          setSearch('')
        }}
        aria-expanded={isOpen}
      >
        <span>{value || 'Все'}</span>
        <span className={`sort-arrow pill-arrow ${isOpen ? 'asc' : 'desc'}`} />
      </button>

      {isOpen && (
        <div className="status-options">
          {CONTACT_STATUSES.length > 8 && (
            <input
                type="search"
                placeholder="Поиск статуса"
                value={search}
                onChange={event => setSearch(event.target.value)}
            />
           )}

            {showAll && (
                <button type="button" onClick={() => handleSelect('')}>
                Все
                </button>
            )}

          {filteredStatuses.map(status => (
            <button
              type="button"
              key={status}
              onClick={() => handleSelect(status)}
            >
              {status}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default StatusSelect
import ContactForm from './ContactForm'
import type { Contact } from '../types/contact'
import type { ContactFormData } from '.././schemas/contactSchema'

type ContactCardProps = {
    readonly selectedContact: Contact | undefined
    readonly isCreating: boolean
    readonly onSave: (data: ContactFormData) => Promise<void>
}

function ContactCard({
    selectedContact,
    isCreating,
    onSave
}: ContactCardProps) {
    return (
        <div className="contact-card">
            <h2>Карточка контакта</h2>

            <div className="card-content">
                {selectedContact || isCreating ? (
                    <ContactForm
                    key={selectedContact?.id ?? 'new'}
                    contact={selectedContact}
                    onSave={onSave}
                    />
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
        </div>
    )
}

export default ContactCard
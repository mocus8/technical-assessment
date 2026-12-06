import { useState, useEffect } from 'react'
import { useForm, Controller, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, contactDraftSchema } from '../schemas/contactSchema'
import type { ContactFormData } from '../schemas/contactSchema'
import type { Contact } from '../types/contact'
import StatusSelect from './StatusSelect'

type ContactFormProps = {
    readonly contact: Contact | undefined
    readonly onSave: (data: ContactFormData) => Promise<void>
}

function readDraft(key: string): ContactFormData | null {
    try {
        const saved = localStorage.getItem(key)

        if (!saved) return null

        const result = contactDraftSchema.safeParse(JSON.parse(saved))

        return result.success ? result.data : null
    } catch {
        return null
    }
}

function ContactForm({ contact, onSave }: ContactFormProps) {
  const draftKey = `contact-draft:${contact?.id ?? 'new'}`

  const initialValues: ContactFormData = {
      fullName: contact?.fullName ?? '',
      company: contact?.company ?? '',
      email: contact?.email ?? '',
      status: contact?.status ?? 'new',
  }

  const [restoredDraft] = useState(() => readDraft(draftKey))
  const [showRestored, setShowRestored] = useState(restoredDraft !== null)

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: restoredDraft ?? initialValues,
  })

  const [fullName, company, email, status] = useWatch({
    control,
    name: ['fullName', 'company', 'email', 'status'],
  })
  
  const draftJson = JSON.stringify({ fullName, company, email, status })
  const initialJson = JSON.stringify(initialValues)
  
  useEffect(() => {
    if (draftJson === initialJson) {
      localStorage.removeItem(draftKey)
    } else {
      localStorage.setItem(draftKey, draftJson)
    }
  }, [draftJson, initialJson, draftKey])

  function clearDraft() {
    localStorage.removeItem(draftKey)
    setShowRestored(false)
    reset(initialValues)
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit(async data => {
        try {
          await onSave(data)
      
          localStorage.removeItem(draftKey)
          setShowRestored(false)
          reset(data)
        } catch (error) {
          setError('root', {
            message: error instanceof Error
              ? error.message
              : 'Ошибка сохранения',
          })
        }
      })}
      noValidate
    >
        {showRestored && (
        <div className="draft-banner">
            <span>Восстановлены несохранённые данные</span>
            <button type="button" onClick={clearDraft}>
            Очистить
            </button>
        </div>
        )}

      <label>
        <span>ФИО</span>
        <input {...register('fullName')} />
        <small>{errors.fullName?.message}</small>
      </label>

      <label>
        <span>Компания</span>
        <input {...register('company')} />
        <small>{errors.company?.message}</small>
      </label>

      <label>
        <span>Email</span>
        <input type="email" {...register('email')} />
        <small>{errors.email?.message}</small>
      </label>

      <div className="form-status">
        <span>Статус</span>
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <StatusSelect
              value={field.value}
              showAll={false}
              onChange={value => {
                if (value !== '') field.onChange(value)
              }}
            />
          )}
        />
      </div>

      {errors.root && <p>{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Сохранение...' : 'Сохранить'}
      </button>
      
      <button type="button" onClick={clearDraft}>
        Отмена
      </button>
    </form>
  )
}

export default ContactForm
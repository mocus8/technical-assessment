import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema } from '../schemas/contactSchema'
import type { ContactFormData } from '../schemas/contactSchema'
import type { Contact } from '../types/contact'
import StatusSelect from './StatusSelect'

type ContactFormProps = {
    readonly contact: Contact | undefined
    readonly onSave: (data: ContactFormData) => void
}

function ContactForm({ contact, onSave }: ContactFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
        fullName: contact?.fullName ?? '',
        company: contact?.company ?? '',
        email: contact?.email ?? '',
        status: contact?.status ?? 'new',
    },
  })

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit(data => {
        onSave(data)
        reset(data)
      })}
      noValidate
    >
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

      <button type="submit">Сохранить</button>
      <button type="button" onClick={() => reset()}>
        Отмена
      </button>
    </form>
  )
}

export default ContactForm
import express from 'express'
import { contacts } from './data/contacts.js'
import { contactSchema } from './schemas/contactSchema.js'

const app = express()
app.disable('x-powered-by')

const PORT = 3001

app.use(express.json())

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`)
})

app.get('/api/contacts', (req, res) => {
    res.json(contacts)
})

app.post('/api/contacts', (req, res) => {
    const result = contactSchema.safeParse(req.body)
  
    if (!result.success) {
      return res.status(400).json({
        message: 'Некорректные данные контакта',
      })
    }
  
    const newContact = {
      ...result.data,
      id: Math.max(0, ...contacts.map(contact => contact.id)) + 1,
      createdAt: new Date().toISOString().slice(0, 10),
    }
  
    contacts.push(newContact)
  
    res.status(201).json(newContact)
  })

  app.patch('/api/contacts/:id', (req, res) => {
  const id = Number(req.params.id)
  const contact = contacts.find(contact => contact.id === id)

  if (!contact) {
    return res.status(404).json({
      message: 'Контакт не найден',
    })
  }

  const result = contactSchema.partial().safeParse(req.body)

  if (!result.success) {
    return res.status(400).json({
      message: 'Некорректные данные контакта',
    })
  }

  Object.assign(contact, result.data)

  res.json(contact)
})

app.patch('/api/contacts/:id', (req, res) => {
    const id = Number(req.params.id)
    const contact = contacts.find(contact => contact.id === id)

    if (!contact) {
        return res.status(404).json({
        message: 'Контакт не найден',
        })
    }

    const result = contactSchema.partial().safeParse(req.body)

    if (!result.success) {
        return res.status(400).json({
        message: 'Некорректные данные контакта',
        })
    }

    Object.assign(contact, result.data)

    res.json(contact)
})
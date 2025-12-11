import { Router } from 'express'

const router = Router()
const items = [
  { id: 1, name: 'First item' },
  { id: 2, name: 'Second item' },
]

router.get('/', (req, res) => {
  res.json(items)
})

router.post('/', (req, res) => {
  const { name } = req.body
  if (!name) {
    return res.status(400).json({ error: 'Name is required' })
  }

  const newItem = {
    id: items.length ? items[items.length - 1].id + 1 : 1,
    name,
  }
  items.push(newItem)
  res.status(201).json(newItem)
})

export default router

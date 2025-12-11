import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.js'
import itemsRouter from './routes/items.js'

const app = express()
const PORT = process.env.PORT || 4000
const BASE_PATH = process.env.BASE_PATH || ''

app.use(cors())
app.use(express.json())

app.get(`${BASE_PATH}/`, (req, res) => {
  res.json({ message: 'Welcome to the interview backend API' })
})

app.use(`${BASE_PATH}/api/health`, healthRouter)
app.use(`${BASE_PATH}/api/items`, itemsRouter)

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}${BASE_PATH || '(no base path)'}`)
})

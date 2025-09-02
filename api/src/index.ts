import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import pkg from 'pg'
const { Pool } = pkg

const app = express()
app.use(cors())
app.use(express.json())

const port = process.env.PORT || 3000
const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set")
}
const pool = new Pool({ connectionString: databaseUrl })

app.get('/health', (_req, res) => res.json({ ok: true }))

app.get('/api/todos', async (_req, res) => {
  const { rows } = await pool.query('SELECT id, title, done, created_at FROM todos ORDER BY id DESC')
  res.json(rows)
})

app.post('/api/todos', async (req, res) => {
  const { title } = req.body
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'title is required' })
  }
  const { rows } = await pool.query(
    'INSERT INTO todos(title, done) VALUES ($1, false) RETURNING id, title, done, created_at',
    [title]
  )
  res.status(201).json(rows[0])
})

app.patch('/api/todos/:id/toggle', async (req, res) => {
  const id = Number(req.params.id)
  const { rows } = await pool.query(
    'UPDATE todos SET done = NOT done WHERE id = $1 RETURNING id, title, done, created_at',
    [id]
  )
  if (!rows[0]) return res.status(404).json({ error: 'not found' })
  res.json(rows[0])
})

app.delete('/api/todos/:id', async (req, res) => {
  const id = Number(req.params.id)
  await pool.query('DELETE FROM todos WHERE id = $1', [id])
  res.status(204).end()
})

app.listen(port, () => {
  console.log(`API listening on port ${port}`)
})

// Start with:  node server.js
import 'dotenv/config' // loads variables from .env
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'

const app = express()
const PORT = process.env.PORT || 3000

// ---------- middleware ----------
const origins = (process.env.CORS_ORIGIN || '*').split(',').map((s) => s.trim())
app.use(cors({ origin: origins.includes('*') ? true : origins }))
app.use(express.json())

// ---------- flags (kept server-side, from .env) ----------
function getFlags() {
  try {
    return JSON.parse(process.env.FLAGS || '{}')
  } catch {
    return {}
  }
}

app.get('/api/health', (req, res) => res.json({ ok: true }))

const submitLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts, slow down.' },
})

app.post('/api/submit', submitLimiter, (req, res) => {
  const { challenge, flag } = req.body || {}
  const expected = getFlags()[challenge]
  if (!expected) return res.status(404).json({ error: 'Unknown challenge' })
  res.json({ correct: typeof flag === 'string' && flag.trim() === expected })
})

// app.get('/api/c03/secret', (req, res) => { ... })

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }))

app.listen(PORT, () => console.log(`CTF backend running on http://localhost:${PORT}`))

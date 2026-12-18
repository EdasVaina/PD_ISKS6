import { Router } from 'express'
import rateLimit from 'express-rate-limit'

const router = Router()

function getFlags() {
  try {
    return JSON.parse(process.env.FLAGS || '{}')
  } catch {
    return {}
  }
}

router.get('/health', (req, res) => res.json({ ok: true }))


const submitLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts, slow down.' },
})

router.post('/submit', submitLimiter, (req, res) => {
  const { challenge, flag } = req.body || {}
  const expected = getFlags()[challenge]
  if (!expected) return res.status(404).json({ error: 'Unknown challenge' })
  res.json({ correct: typeof flag === 'string' && flag.trim() === expected })
})

// router.get('/c03/secret', (req, res) => { ... })

export default router

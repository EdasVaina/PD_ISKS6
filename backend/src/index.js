import express from 'express'
import cors from 'cors'
import routes from './routes.js'

const app = express()
const port = process.env.PORT || 3000

const origins = (process.env.CORS_ORIGIN || '*').split(',').map((s) => s.trim())
app.use(cors({ origin: origins.includes('*') ? true : origins }))
app.use(express.json())

app.use('/api', routes)

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }))

app.listen(port, () => console.log(`CTF backend listening on :${port}`))

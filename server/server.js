import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'
import express from 'express'
import app from './app.js'
import connectDB from './config/db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// When self-hosting in production, serve the built React app from the same server
const dist = path.join(__dirname, '..', 'dist')
if (process.env.NODE_ENV === 'production' && fs.existsSync(dist)) {
  app.use(express.static(dist))
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')))
}

const PORT = process.env.PORT || 5000
connectDB()
  .then(() => app.listen(PORT, () => console.log(`SOLE API running on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('Failed to start server:', err.message)
    process.exit(1)
  })

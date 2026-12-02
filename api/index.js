import app from '../server/app.js'
import connectDB from '../server/config/db.js'

export default async function handler(req, res) {
  try {
    await connectDB()
  } catch (err) {
    console.error('DB connection failed:', err.message)
    return res.status(500).json({ message: 'Database connection failed' })
  }
  return app(req, res)
}
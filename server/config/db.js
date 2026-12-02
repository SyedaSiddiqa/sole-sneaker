import mongoose from 'mongoose'

// Reuse the connection between serverless invocations
const cached = (globalThis.__mongoose ||= { conn: null, promise: null })

export default async function connectDB() {
  if (cached.conn) return cached.conn
  const uri = process.env.MONGO_URI
  if (!uri) throw new Error('MONGO_URI is not defined in environment variables')

  if (!cached.promise) {
    mongoose.set('strictQuery', true)
    cached.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 8000, maxPoolSize: 5 })
      .then((conn) => {
        console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`)
        return conn
      })
  }
  try {
    cached.conn = await cached.promise
  } catch (err) {
    cached.promise = null
    throw err
  }
  return cached.conn
}

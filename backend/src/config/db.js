import mongoose from 'mongoose'

let isConnected = false

export default async function connectDB() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    console.warn(
      '[database] No MONGODB_URI provided. API will serve read-only data from the in-memory catalog.',
    )
    return null
  }

  if (isConnected) {
    return mongoose.connection
  }

  try {
    const connection = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    })
    isConnected = true
    console.log(`[database] Connected to MongoDB: ${connection.connection.host}`)
    return connection
  } catch (error) {
    console.error('[database] MongoDB connection failed. Falling back to in-memory data.', error.message)
    return null
  }
}


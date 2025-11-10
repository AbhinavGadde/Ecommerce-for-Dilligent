import dotenv from 'dotenv'
import http from 'http'
import app from './app.js'
import connectDB from './config/db.js'

dotenv.config()

const PORT = process.env.PORT || 5000

async function bootstrap() {
  await connectDB()

  const server = http.createServer(app)

  server.listen(PORT, () => {
    console.log(`[server] API ready on http://localhost:${PORT}`)
  })

  const signals = ['SIGINT', 'SIGTERM']
  signals.forEach((signal) => {
    process.on(signal, () => {
      console.log(`[server] Received ${signal}. Closing server.`)
      server.close(() => {
        console.log('[server] Shutdown complete.')
        process.exit(0)
      })
    })
  })
}

bootstrap().catch((error) => {
  console.error('[server] Failed to start API', error)
  process.exit(1)
})


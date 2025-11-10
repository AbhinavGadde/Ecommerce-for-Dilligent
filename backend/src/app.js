import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import productRoutes from './routes/productRoutes.js'

const app = express()

const allowlist = (process.env.FRONTEND_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin: allowlist.length ? allowlist : true,
    credentials: true,
  }),
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

if (process.env.NODE_ENV !== 'test') {
  app.use(
    morgan('dev', {
      skip: () => process.env.NODE_ENV === 'test',
    }),
  )
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() })
})

app.use('/api/products', productRoutes)

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

app.use((err, req, res, _next) => {
  console.error('[server] Unhandled error', err)
  const status = err.status || 500
  res.status(status).json({
    message: err.message || 'Something went wrong',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

export default app


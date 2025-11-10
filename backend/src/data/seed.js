import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Product from '../models/Product.js'
import products from './products.js'

dotenv.config()

async function seed() {
  if (!process.env.MONGODB_URI) {
    console.error('Please set MONGODB_URI in your environment to seed the database.')
    process.exit(1)
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI)
    await Product.deleteMany({})
    const inserted = await Product.insertMany(products)
    console.log(`Seeded ${inserted.length} products.`)
    process.exit(0)
  } catch (error) {
    console.error('Failed to seed products:', error)
    process.exit(1)
  }
}

seed()


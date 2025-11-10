import mongoose from 'mongoose'
import Product from '../models/Product.js'
import fallbackProducts from '../data/products.js'
import asyncHandler from '../utils/asyncHandler.js'

function normalizeProduct(product) {
  if (!product) return null
  const id = product._id?.toString?.() ?? product.id
  return {
    ...product,
    id,
    _id: id,
  }
}

function formatFallback(products) {
  return products.map((item) => normalizeProduct(item))
}

const fallbackCatalog = formatFallback(fallbackProducts)

function isDatabaseReady() {
  return mongoose.connection?.readyState === 1
}

export const getProducts = asyncHandler(async (req, res) => {
  if (isDatabaseReady()) {
    try {
      const products = await Product.find({ status: { $ne: 'archived' } })
        .sort({ createdAt: -1 })
        .lean()

      if (products?.length) {
        return res.json(products.map((product) => normalizeProduct(product)))
      }
    } catch (error) {
      console.error('[products] Query failed. Using in-memory catalog.', error.message)
    }
  }

  return res.json(fallbackCatalog)
})

export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params

  if (isDatabaseReady() && mongoose.Types.ObjectId.isValid(id)) {
    try {
      const product = await Product.findById(id).lean()
      if (product) {
        return res.json(normalizeProduct(product))
      }
    } catch (error) {
      console.error(`[products] Failed to locate product ${id} in database.`, error.message)
    }
  }

  const fallbackProduct = fallbackCatalog.find((item) => item.id === id)
  if (!fallbackProduct) {
    return res.status(404).json({ message: 'Product not found' })
  }

  return res.json(fallbackProduct)
})


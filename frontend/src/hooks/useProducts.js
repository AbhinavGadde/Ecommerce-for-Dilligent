import { useEffect, useState } from 'react'
import api from '../services/api'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function fetchProducts() {
      setLoading(true)
      try {
        const response = await api.get('/products')
        if (!isMounted) return
        setProducts(response.data)
        setError(null)
      } catch (err) {
        console.error('Failed to fetch products', err)
        if (!isMounted) return
        setError(err)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()

    return () => {
      isMounted = false
    }
  }, [])

  return { products, loading, error }
}

export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    let isMounted = true

    async function fetchProduct() {
      setLoading(true)
      try {
        const response = await api.get(`/products/${id}`)
        if (!isMounted) return
        setProduct(response.data)
        setError(null)
      } catch (err) {
        console.error('Failed to fetch product', err)
        if (!isMounted) return
        setError(err)
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      isMounted = false
    }
  }, [id])

  return { product, loading, error }
}


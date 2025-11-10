/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'

const CartContext = createContext()
const STORAGE_KEY = 'ecommerce_cart_v1'

const initialState = {
  items: [],
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity } = action.payload
      const productId = product._id ?? product.id
      const existing = state.items.find((item) => item.id === productId)

      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === productId
              ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
              : item,
          ),
        }
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: Math.min(quantity, 99),
          },
        ],
      }
    }
    case 'UPDATE_QUANTITY': {
      const { id, quantity } = action.payload
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== id),
        }
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, quantity: Math.min(quantity, 99) } : item,
        ),
      }
    }
    case 'REMOVE_ITEM': {
      const { id } = action.payload
      return {
        ...state,
        items: state.items.filter((item) => item.id !== id),
      }
    }
    case 'CLEAR':
      return initialState
    default:
      return state
  }
}

function loadInitialState() {
  if (typeof window === 'undefined') {
    return initialState
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return initialState
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed.items)) return initialState
    return {
      items: parsed.items.map((item) => ({
        ...item,
        quantity: Number(item.quantity) || 0,
      })),
    }
  } catch (error) {
    console.warn('Failed to parse cart from storage', error)
    return initialState
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState, loadInitialState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const addToCart = useCallback((product, quantity = 1) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity } })
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })
  }, [])

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const cartCount = useMemo(
    () => state.items.reduce((total, item) => total + item.quantity, 0),
    [state.items],
  )

  const cartTotal = useMemo(
    () =>
      state.items.reduce((total, item) => total + item.quantity * Number(item.price || 0), 0),
    [state.items],
  )

  const value = useMemo(
    () => ({
      items: state.items,
      cartCount,
      cartTotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [state.items, cartCount, cartTotal, addToCart, updateQuantity, removeFromCart, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}


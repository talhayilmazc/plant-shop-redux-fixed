
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [] // {id, name, price, image, quantity}
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload
      const existing = state.items.find(i => i.id === item.id)
      if (!existing) state.items.push({ ...item, quantity: 1 })
    },
    increment: (state, action) => {
      const it = state.items.find(i => i.id === action.payload)
      if (it) it.quantity += 1
    },
    decrement: (state, action) => {
      const it = state.items.find(i => i.id === action.payload)
      if (it && it.quantity > 1) it.quantity -= 1
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    clear: (state) => { state.items = [] }
  }
})

export const selectTotalCount = (state) => state.cart.items.reduce((a,b)=>a+b.quantity, 0)
export const selectTotalCost = (state) => state.cart.items.reduce((a,b)=>a+b.price*b.quantity, 0)
export const selectIds = (state) => state.cart.items.map(i=>i.id)

export const { addToCart, increment, decrement, removeItem, clear } = cartSlice.actions
export default cartSlice.reducer

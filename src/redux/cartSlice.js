import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  totalPrice: 0,
  totalCount: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const findItem = state.items.find((obj) => obj.cartId === action.payload.cartId)
      if (findItem) {
        findItem.count++
      } else {
        state.items.push({ ...action.payload, count: 1 })
      }
      state.totalPrice = state.items.reduce((sum, obj) => sum + obj.price * obj.count, 0)
      state.totalCount = state.items.reduce((sum, obj) => sum + obj.count, 0)
    },
    minusItem(state, action) {
      const findItem = state.items.find((obj) => obj.cartId === action.payload)
      if (findItem) {
        findItem.count--
      }
      state.totalPrice = state.items.reduce((sum, obj) => sum + obj.price * obj.count, 0)
      state.totalCount = state.items.reduce((sum, obj) => sum + obj.count, 0)
    },
    removeItem(state, action) {
      state.items = state.items.filter((obj) => obj.cartId !== action.payload)
      state.totalPrice = state.items.reduce((sum, obj) => sum + obj.price * obj.count, 0)
      state.totalCount = state.items.reduce((sum, obj) => sum + obj.count, 0)
    },
    clearItems(state) {
      state.items = []
      state.totalPrice = 0
      state.totalCount = 0
    },
  },
})

export const { addItem, minusItem, removeItem, clearItems } = cartSlice.actions
export default cartSlice.reducer
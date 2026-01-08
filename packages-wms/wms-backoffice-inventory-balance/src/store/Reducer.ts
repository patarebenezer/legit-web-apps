import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const ProductCodeSlice = createSlice({
  name: 'BACKOFFICE-INVENTORY-BALANCE',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = ProductCodeSlice

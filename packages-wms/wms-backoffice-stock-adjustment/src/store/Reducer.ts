import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const StockAdjustmentSlice = createSlice({
  name: 'BACKOFFICE-STOCK-ADJUSTMNET-WMS',
  initialState,
  reducers: {
    stockAdjustmentGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = StockAdjustmentSlice

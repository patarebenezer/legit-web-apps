import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const StockVarianceWmsSlice = createSlice({
  name: 'BACKOFFICE-STOCK-VARIANCE-WMS',
  initialState,
  reducers: {
    stockVarianceGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = StockVarianceWmsSlice

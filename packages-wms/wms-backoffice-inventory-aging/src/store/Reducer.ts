import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const InventoryAgingReportCodeSlice = createSlice({
  name: 'BACKOFFICE-INVENTORY-AGING-REPORT',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = InventoryAgingReportCodeSlice

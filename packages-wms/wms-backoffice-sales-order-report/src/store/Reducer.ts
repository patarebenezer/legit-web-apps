import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const SalesOrderReportCodeSlice = createSlice({
  name: 'BACKOFFICE-SALES-ORDER-REPORT',
  initialState,
  reducers: {
    getList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = SalesOrderReportCodeSlice

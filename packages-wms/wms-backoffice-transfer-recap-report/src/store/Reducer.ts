import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const TransferRecapReportCodeSlice = createSlice({
  name: 'BACKOFFICE-TRANSFER-RECAP-REPORT',
  initialState,
  reducers: {
    getList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = TransferRecapReportCodeSlice

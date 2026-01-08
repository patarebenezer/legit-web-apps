import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const PORecapReportCodeSlice = createSlice({
  name: 'BACKOFFICE-PO-RECAP-REPORT',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = PORecapReportCodeSlice

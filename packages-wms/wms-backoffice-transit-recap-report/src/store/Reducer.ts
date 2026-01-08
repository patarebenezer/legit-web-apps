import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const TransitrRecapReportCodeSlice = createSlice({
  name: 'BACKOFFICE-TRANSIT-RECAP-REPORT',
  initialState,
  reducers: {
    getList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = TransitrRecapReportCodeSlice

import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const MissingItemReportCodeSlice = createSlice({
  name: 'BACKOFFICE-MISSING-ITEM-REPORT',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = MissingItemReportCodeSlice

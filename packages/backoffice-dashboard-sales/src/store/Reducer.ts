import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const DashboardWmsSlice = createSlice({
  name: 'BACKOFFICE-DASHBOARD',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = DashboardWmsSlice

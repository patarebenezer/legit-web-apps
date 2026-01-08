import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const SalesOrderWmsSlice = createSlice({
  name: 'BACKOFFICE-SALES-ORDER',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = SalesOrderWmsSlice

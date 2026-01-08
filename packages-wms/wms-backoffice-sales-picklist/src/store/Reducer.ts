import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const SalesOrderPicklistWmsSlice = createSlice({
  name: 'BACKOFFICE-SALES-ORDER-PICKLIST',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = SalesOrderPicklistWmsSlice

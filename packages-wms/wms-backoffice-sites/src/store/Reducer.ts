import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const SalesOrderOutWmsSlice = createSlice({
  name: 'BACKOFFICE-SITES',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = SalesOrderOutWmsSlice

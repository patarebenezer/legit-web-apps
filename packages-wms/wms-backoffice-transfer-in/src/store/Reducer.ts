import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const CustomerSlice = createSlice({
  name: 'BACKOFFICE-TRANSFER-IN',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = CustomerSlice

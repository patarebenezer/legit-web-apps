import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const WarehouseSlice = createSlice({
  name: 'BACKOFFICE-TRANSFER-REQUEST',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = WarehouseSlice

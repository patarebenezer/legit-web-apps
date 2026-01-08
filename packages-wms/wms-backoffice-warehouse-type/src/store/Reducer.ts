import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const WarehouseTypeWmsSlice = createSlice({
  name: 'BACKOFFICE-MASTER-WAREHOUSE-TYPE',
  initialState,
  reducers: {
    warehouseTypeGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = WarehouseTypeWmsSlice

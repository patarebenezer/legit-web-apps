import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const MasterBrandWmsSlice = createSlice({
  name: 'BACKOFFICE-MASTER-BRAND',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = MasterBrandWmsSlice

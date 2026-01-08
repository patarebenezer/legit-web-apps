import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const MiscInWmsSlice = createSlice({
  name: 'BACKOFFICE-MISC-IN',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = MiscInWmsSlice

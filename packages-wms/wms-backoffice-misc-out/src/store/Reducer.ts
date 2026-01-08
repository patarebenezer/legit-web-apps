import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const MiscOutWmsSlice = createSlice({
  name: 'BACKOFFICE-MISC-OUT',
  initialState,
  reducers: {
    setScannedData: (state, action) => {
      state.scannedData = action.payload
    },
    clearScannedData: state => {
      state.scannedData = null
    }
  }
})

export const { name, actions, reducer } = MiscOutWmsSlice

import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const TransferOutSlice = createSlice({
  name: 'BACKOFFICE-TRANSFER-PICKLIST',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = TransferOutSlice

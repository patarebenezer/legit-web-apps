import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const TransferInvestigateSlice = createSlice({
  name: 'BACKOFFICE-TRANSFER-INVESTIGATE',
  initialState,
  reducers: {
    tableGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = TransferInvestigateSlice

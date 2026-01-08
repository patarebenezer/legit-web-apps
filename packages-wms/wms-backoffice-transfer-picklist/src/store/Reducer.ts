import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const TransferPicklistSlice = createSlice({
  name: 'BACKOFFICE-TRANSFER-PICKLIST',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    }),
    getSelectedProduct: (state, action) => ({
      ...state,
      selectedProduct: action.payload
    })
  }
})

export const { name, actions, reducer } = TransferPicklistSlice

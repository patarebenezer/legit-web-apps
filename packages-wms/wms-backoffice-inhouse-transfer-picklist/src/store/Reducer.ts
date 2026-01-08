import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const TransferPicklistSlice = createSlice({
  name: 'BACKOFFICE-INHOUSE-TRANSFER-PICKLIST',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = TransferPicklistSlice

import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const ItemsSlice = createSlice({
  name: 'BACKOFFICE-ITEMS',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = ItemsSlice

import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const ProductCodeSlice = createSlice({
  name: 'BACKOFFICE-REASON',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = ProductCodeSlice

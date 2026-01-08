import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const AuthSlice = createSlice({
  name: 'BACKOFFICE-VARIANTCATEGORY',
  initialState,
  reducers: {
    variantcategoryGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = AuthSlice

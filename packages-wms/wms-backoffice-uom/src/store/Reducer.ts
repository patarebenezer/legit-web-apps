import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const AuthSlice = createSlice({
  name: 'BACKOFFICE-UOM',
  initialState,
  reducers: {
    uomGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = AuthSlice

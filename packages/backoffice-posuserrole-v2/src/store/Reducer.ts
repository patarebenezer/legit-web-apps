import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const AuthSlice = createSlice({
  name: 'BACKOFFICE-MENUCATEGORY',
  initialState,
  reducers: {
    menuCategoryGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = AuthSlice

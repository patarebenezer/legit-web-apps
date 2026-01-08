import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const AuthSlice = createSlice({
  name: 'BACKOFFICE-USER-MANAGEMENT',
  initialState,
  reducers: {}
})

export const { name, actions, reducer } = AuthSlice

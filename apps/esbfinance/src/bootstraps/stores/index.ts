import { createSlice } from '@reduxjs/toolkit'

export interface IState {
  action: string
  partner: string
  otpIsSend: boolean
  pagination: {
    limit: number
    page: number
    onLoad: boolean
  }
}

const initialState: IState = {
  action: '',
  partner: '',
  otpIsSend: false,
  pagination: {
    limit: 20,
    page: 1,
    onLoad: false
  }
}

export const InitSlice = createSlice({
  name: 'bootstrap',
  initialState,
  reducers: {
    SetPagination: (state, action) => ({
      ...state,
      action: action.type,
      pagination: action.payload
    })
  }
})

export const { name, actions, reducer } = InitSlice

import { createSlice } from '@reduxjs/toolkit'

export interface IState {
  timestamp: string
  status: number
  token: string
  type: string
  AuthOnRequestTokenFetch: boolean
  AuthOnRequestTokenSucces: boolean
  AuthOnRequestTokenError: boolean
  OnRequestOtpParam: object
  OnRequestOtpResponse: object
  OnRequestOtpError: object
  action: string
}

const initialState: IState = {
  timestamp: '',
  status: 200,
  token: '',
  type: '',
  AuthOnRequestTokenFetch: false,
  AuthOnRequestTokenSucces: false,
  AuthOnRequestTokenError: false,
  OnRequestOtpParam: {},
  OnRequestOtpResponse: {},
  OnRequestOtpError: {
    message: '',
    status: 200
  },
  action: ''
}

export const authSlice = createSlice({
  name: 'token',
  initialState,
  reducers: {
    AuthOnRequestToken: (state, action) => ({
      ...state,
      action: action.type,
      AuthOnRequestTokenFetch: true
    }),
    AuthOnRequestTokenFailed: (state, action) => ({
      ...state,
      action: action.type,
      AuthOnRequestTokenFetch: false,
      AuthOnRequestTokenError: true,
      AuthOnRequestTokenSucces: false,
      OnRequestOtpError: action.payload
    }),
    AuthOnRequestTokenSucces: (state, action) => ({
      ...state,
      action: action.type,
      AuthOnRequestTokenFetch: false,
      AuthOnRequestTokenError: false,
      AuthOnRequestTokenSucces: true,
      OnRequestOtpResponse: action.payload
    }),
    AuthOnRequestTokenReset: (state, action) => ({
      ...state,
      action: action.type,
      AuthOnRequestTokenFetch: false,
      AuthOnRequestTokenError: false,
      AuthOnRequestTokenSucces: false
    }),
    AuthSetToken: (state, action) => ({
      ...state,
      token: action.payload.body,
      status: action.payload.status,
      timestamp: action.payload.timestamp,
      action: action.type
    }),
    AuthResetState: () => initialState
  }
})

export const { name, actions, reducer } = authSlice

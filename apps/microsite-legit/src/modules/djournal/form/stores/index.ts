import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type IPayloadRequestCheckNumber = {
  phoneNumber: string
  fullname: string
  email: string
  dateOfBirth: string
  tokenX: string
  captcha: string
  status: string
  partnerName: string
}

export interface IState {
  token: string
  RegisterOnRequestFetch: boolean
  RegisterOnRequestSucces: boolean
  RegisterOnRequestError: boolean
  RegisterOnRequestParam: object
  RegisterOnRequestResponse: object
  RegisterOnRequestResponseError: object
  action: string
}

const initialState: IState = {
  token: '',
  RegisterOnRequestFetch: false,
  RegisterOnRequestSucces: false,
  RegisterOnRequestError: false,
  RegisterOnRequestParam: {},
  RegisterOnRequestResponse: {},
  RegisterOnRequestResponseError: {},
  action: ''
}

export const authSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    RegisterOnRequest: (state, action: PayloadAction<IPayloadRequestCheckNumber>) => ({
      ...state,
      action: action.type,
      RegisterOnRequestParam: action.payload,
      RegisterOnRequestFetch: true
    }),
    RegisterOnRequestFailed: (state, action) => ({
      ...state,
      RegisterOnRequestFetch: false,
      RegisterOnRequestError: true,
      RegisterOnRequestSucces: false,
      RegisterOnRequestResponseError: action.payload,
      action: action.type
    }),
    RegisterOnRequestSucces: (state, action) => ({
      ...state,
      RegisterOnRequestFetch: false,
      RegisterOnRequestError: false,
      RegisterOnRequestSucces: true,
      RegisterOnRequestResponse: action.payload,
      action: action.type
    }),
    RegisterOnRequestReset: (state, action) => ({
      ...state,
      RegisterOnRequestFetch: false,
      RegisterOnRequestError: false,
      RegisterOnRequestSucces: false,
      action: action.type
    }),
    RegisterSetToken: (state, action) => ({
      ...state,
      token: action.payload,
      action: action.type
    }),
    VerifyResetState: () => initialState
  }
})

export const { name, actions, reducer } = authSlice

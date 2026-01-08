import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type IPayloadRequestCheckNumber = {
  phoneNumber: string
  captcha: string
}

export interface IState {
  token: string

  VerifyNumberOnRequestFetch: boolean
  VerifyNumberOnRequestSucces: boolean
  VerifyNumberOnRequestError: boolean
  VerifyNumberOnRequestParam: object
  VerifyNumberOnRequestResponse: object
  VerifyNumberOnRequestResponseError: object
  action: string
}

const initialState: IState = {
  token: '',
  VerifyNumberOnRequestFetch: false,
  VerifyNumberOnRequestSucces: false,
  VerifyNumberOnRequestError: false,
  VerifyNumberOnRequestParam: {},
  VerifyNumberOnRequestResponse: {},
  VerifyNumberOnRequestResponseError: {},
  action: ''
}

export const authSlice = createSlice({
  name: 'verify',
  initialState,
  reducers: {
    VerifyNumberOnRequest: (state, action: PayloadAction<IPayloadRequestCheckNumber>) => ({
      ...state,
      action: action.type,
      VerifyNumberOnRequestParam: action.payload,
      VerifyNumberOnRequestFetch: true
    }),
    VerifyNumberOnRequestFailed: (state, action) => ({
      ...state,
      VerifyNumberOnRequestFetch: false,
      VerifyNumberOnRequestError: true,
      VerifyNumberOnRequestSucces: false,
      VerifyNumberOnRequestResponseError: action.payload,
      action: action.type
    }),
    VerifyNumberOnRequestSucces: (state, action) => ({
      ...state,
      VerifyNumberOnRequestFetch: false,
      VerifyNumberOnRequestError: false,
      VerifyNumberOnRequestSucces: true,
      VerifyNumberOnRequestResponse: action.payload,
      action: action.type
    }),
    VerifyNumberOnRequestReset: (state, action) => ({
      ...state,
      VerifyNumberOnRequestFetch: false,
      VerifyNumberOnRequestError: false,
      VerifyNumberOnRequestSucces: false,
      action: action.type
    }),
    VerifyNumberSetToken: (state, action) => ({
      ...state,
      token: action.payload,
      action: action.type
    }),
    VerifyResetState: () => initialState
  }
})

export const { name, actions, reducer } = authSlice

import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type IPayloadRequestCheckNumber = {
  phoneNumber: string
  captcha: string
}
type IPayloadRequestVerifyOtp = {
  phoneNumber: string
  captcha: string
  otp: string
}

export interface IState {
  token: string
  OnRequestOtpFetch: boolean
  OnRequestOtpSucces: boolean
  OnRequestOtpError: boolean
  OnRequestOtpParam: object
  OnRequestOtpResponse: object
  OnRequestOtpResponseError: object

  OnRequestVerifyOtpFetch: boolean
  OnRequestVerifyOtpSucces: boolean
  OnRequestVerifyOtpError: boolean
  OnRequestVerifyOtpParam: object
  OnRequestVerifyOtpResponse: object
  OnRequestVerifyOtpResponseError: object

  action: string
  actionVerify: string
}

const initialState: IState = {
  token: '',
  OnRequestOtpFetch: false,
  OnRequestOtpSucces: false,
  OnRequestOtpError: false,
  OnRequestOtpParam: {},
  OnRequestOtpResponse: {},
  OnRequestOtpResponseError: {},

  OnRequestVerifyOtpFetch: false,
  OnRequestVerifyOtpSucces: false,
  OnRequestVerifyOtpError: false,
  OnRequestVerifyOtpParam: {},
  OnRequestVerifyOtpResponse: {},
  OnRequestVerifyOtpResponseError: {},

  action: '',
  actionVerify: ''
}

export const InitSlice = createSlice({
  name: 'otp',
  initialState,
  reducers: {
    OnRequestOtp: (state, action: PayloadAction<IPayloadRequestCheckNumber>) => ({
      ...state,
      OnRequestOtpParam: action.payload,
      action: action.type,
      OnRequestOtpFetch: true
    }),
    OnRequestOtpFailed: (state, action) => ({
      ...state,
      OnRequestOtpFetch: false,
      OnRequestOtpError: true,
      OnRequestOtpSucces: false,
      OnRequestOtpResponseError: action.payload,
      action: action.type
    }),
    OnRequestOtpSucces: (state, action) => ({
      ...state,
      OnRequestOtpFetch: false,
      OnRequestOtpError: false,
      OnRequestOtpSucces: true,
      OnRequestOtpResponse: action.payload,
      action: action.type
    }),
    OnRequestOtpReset: (state, action) => ({
      ...state,
      OnRequestOtpError: false,
      OnRequestOtpFetch: false,
      OnRequestOtpSucces: false,
      action: action.type
    }),
    OnRequestVerifyOtp: (state, action: PayloadAction<IPayloadRequestVerifyOtp>) => ({
      ...state,
      actionVerify: action.type,
      OnRequestVerifyOtpParam: action.payload,
      OnRequestVerifyOtpFetch: true
    }),
    OnRequestVerifyOtpFailed: (state, action) => ({
      ...state,
      OnRequestVerifyOtpFetch: false,
      OnRequestVerifyOtpError: true,
      OnRequestVerifyOtpSucces: false,
      OnRequestVerifyOtpResponseError: action.payload,
      actionVerify: action.type
    }),
    OnRequestVerifyOtpSucces: (state, action) => ({
      ...state,
      OnRequestVerifyOtpFetch: false,
      OnRequestVerifyOtpError: false,
      OnRequestVerifyOtpSucces: true,
      OnRequestVerifyOtpResponse: action.payload,
      actionVerify: action.type
    }),
    OnRequestVerifyOtpReset: (state, action) => ({
      ...state,
      actionVerify: action.type,
      OnRequestVerifyOtpFetch: false,
      OnRequestVerifyOtpError: false,
      OnRequestVerifyOtpSucces: false
    }),
    setResetOnRequestVerifyOtpResponse: (state, action) => ({
      ...state,
      action: action.type,
      OnRequestOtpResponse: action.payload
    })
  }
})

export const { name, actions, reducer } = InitSlice

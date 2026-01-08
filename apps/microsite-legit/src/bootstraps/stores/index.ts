import { IStep1, IStep2, IStep3, IStep4 } from '@bootstraps/types'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface IState {
  step1: IStep1
  step2: IStep2
  step3: IStep3
  step4: IStep4
  action: string
  partner: string
  otpIsSend: boolean
}

const initialState: IState = {
  step1: {
    name: '',
    token: ''
  },
  step2: {
    name: '',
    phoneNumber: '',
    token: '',
    status: ''
  },
  step3: {
    name: '',
    status: false,
    token: ''
  },
  step4: {
    name: '',
    fullname: '',
    email: '',
    dateOfBirth: '',
    pin: ''
  },
  action: '',
  partner: '',
  otpIsSend: false
}

export const InitSlice = createSlice({
  name: 'bootstrap',
  initialState,
  reducers: {
    BootstrapSetStep1: (state, action: PayloadAction<IStep1>) => ({
      ...state,
      action: action.type,
      step1: action.payload
    }),
    BootstrapSetStep2: (state, action: PayloadAction<IStep2>) => ({
      ...state,
      action: action.type,
      step2: action.payload
    }),
    BootstrapSetStep3: (state, action: PayloadAction<IStep3>) => ({
      ...state,
      action: action.type,
      step3: action.payload
    }),
    BootstrapSetStep4: (state, action: PayloadAction<IStep4>) => ({
      ...state,
      action: action.type,
      step4: action.payload
    }),
    BootstrapReset() {},
    BootstrapResetStep1: state => ({
      ...state,
      step1: {
        name: 'onBoarding',
        token: '',
        partner: ''
      }
    }),
    BootstrapResetStep2: state => ({
      ...state,
      step2: {
        name: 'verifyMember',
        phoneNumber: '',
        token: '',
        status: ''
      }
    }),
    BootstrapResetStep3: state => ({
      ...state,
      step3: {
        name: 'verifyOtp',
        status: false,
        token: ''
      }
    }),
    BootstrapResetStep4: state => ({
      ...state,
      step4: {
        name: 'formdata',
        fullname: '',
        email: '',
        dateOfBirth: ''
      },
      otpIsSend: false
    }),
    BootstrapSetPartner: (state, action) => ({
      ...state,
      action: action.type,
      partner: action.payload
    }),
    BootstrapSetOtp: (state, action) => ({
      ...state,
      action: action.type,
      otpIsSend: action.payload
    })
  }
})

export const { name, actions, reducer } = InitSlice

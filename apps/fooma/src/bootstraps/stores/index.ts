import { ISetTransId } from '@bootstraps/types'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import moment from 'moment'

export interface IState {
  action: string
  partner: string
  transId: string
  branchCode: string
  companyCode: string
  deviceId: string
  createdTime: any
  baseUrl: string
  outletId: number
  isStay: boolean
}

const initialState: IState = {
  action: '',
  partner: '',
  transId: '',
  branchCode: '',
  companyCode: '',
  deviceId: '',
  createdTime: '',
  baseUrl: '',
  outletId: -99,
  isStay: false
}

export const InitSlice = createSlice({
  name: 'fooma-bootstrap',
  initialState,
  reducers: {
    BootstrapSetTransID: (state, action: PayloadAction<ISetTransId>) => ({
      ...state,
      action: action.type,
      transId: action.payload.transId,
      branchCode: action.payload.branchCode,
      companyCode: action.payload.companyCode,
      deviceId: action.payload.deviceId,
      baseUrl: action.payload.baseUrl,
      outletId: action.payload.outletId,
      createdTime: moment()
    }),
    BootstrapSetDeviceId: (state, action) => ({
      ...state,
      action: action.type,
      deviceId: action.payload
    }),
    BootstrapSetIsStay: (state, action) => ({
      ...state,
      action: action.type,
      isStay: action.payload
    })
  }
})

export const { name, actions, reducer } = InitSlice

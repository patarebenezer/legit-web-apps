import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Token {
  refresh_token: string
  token_type: string
  access_token: string
  expires_in: number
  createdTime: any
  transId: string
}

interface IState {
  actions: string
  type: 'success' | 'error' | 'warning' | 'info'
  msg: string
  token: Token
  data: {
    branchCode: string
    companyCode: string
    devideId: string
    transID: string
  }
}
interface IPayloadAlert {
  type: 'success' | 'error' | 'warning' | 'info'
  msg: string
}

const initState: IState = {
  actions: '',
  type: 'info',
  msg: '',
  data: {
    branchCode: '',
    companyCode: '',
    devideId: '',
    transID: ''
  },
  token: {
    refresh_token: '',
    token_type: '',
    access_token: '',
    expires_in: 0,
    createdTime: '',
    transId: ''
  }
}

const UtilsSlice = createSlice({
  name: 'FOOMA-UTILS',
  initialState: initState,
  reducers: {
    UtilsShowAlert: (state, action: PayloadAction<IPayloadAlert>) => {
      const { type, payload } = action
      state.actions = type
      state.msg = payload.msg
      state.type = payload.type
    },
    UtilsResetAlert() {
      return {
        ...initState
      }
    },
    AuthSetToken: (state, action) => ({
      ...state,
      token: action.payload
    }),
    AuthSetData: (state, action) => ({
      ...state,
      data: action.payload
    })
  }
})

export const { name, actions, reducer } = UtilsSlice

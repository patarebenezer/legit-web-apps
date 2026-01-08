import { createSlice } from '@reduxjs/toolkit'
import initialState from './authInitialState'

const AuthSlice = createSlice({
  name: 'ODOO-AUTH',
  initialState,
  reducers: {
    authSetToken: (state, action) => {
      return {
        ...state,
        data: action.payload,
        isLogin: true,
        action: action.type
      }
    },
    updateToken: (state, action) => {
      return {
        ...state,
        data: {
          ...state.data,
          access_token: action.payload
        },
        isLogin: true,
        action: action.type
      }
    },
    authLogout: (state, action) => {
      return {
        data: {
          refresh_token: '',
          access_token: '',
          expires_at: 0,
          user_id: 0,
          username: '',
          email: '',
          acls: [],
          site_code: ''
        },
        searchColumn: [],
        isLogin: false,
        action: action.type
      }
    },
    searchColumn: (state, action) => {
      const objExist = state?.searchColumn?.findIndex((o: any) => o?.title === action.payload.title)
      const tempState = state.searchColumn.length ? [...state.searchColumn, action.payload] : [action.payload]
      const tempStateExist = state.searchColumn.length
        ? state?.searchColumn?.map((value: any) => {
            if (action.payload.title === value.title) {
              return action.payload
            } else return value
          })
        : []
      return {
        ...state,
        searchColumn: objExist === -1 ? tempState : tempStateExist,
        action: action.type
      }
    },
    clearSearchColumn: (state, action) => {
      const findIndex = state.searchColumn.findIndex((value: any) => value.title === action.payload)
      const tempState = state.searchColumn.filter((_: any, index: any) => findIndex !== index)
      return {
        ...state,
        searchColumn: tempState,
        action: action.type
      }
    }
  }
})

export const { name, actions, reducer } = AuthSlice

import { createSlice } from '@reduxjs/toolkit'
import initialState from './authInitialState'

const AuthSlice = createSlice({
  name: 'BACKOFFICE-AUTH',
  initialState,
  reducers: {
    authSetToken: (state, action) => {
      return {
        ...state,
        ...action.payload.data,
        isLogin: true,
        action: action.type
      }
    },
    updateToken: (state, action) => {
      return {
        ...state,
        token: action.payload,
        isLogin: true,
        action: action.type
      }
    },
    authLogout: (state, action) => {
      return {
        ...state,
        userData: {
          userId: '',
          email: '',
          isEmailVerified: false,
          mobilePhoneNumber: '',
          isMobilePhoneNumberVerified: false,
          name: '',
          dob: '',
          deviceId: ''
        },
        token: {
          refresh_token: '',
          token_type: '',
          access_token: '',
          expires_in: 0,
          error_description: 'null',
          error: 'null'
        },
        isLogin: false,
        action: action.type
      }
    }
  }
})

export const { name, actions, reducer } = AuthSlice

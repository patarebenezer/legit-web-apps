import { createSlice } from '@reduxjs/toolkit';
import initialState from './authInitialState';

import { HYDRATE } from 'next-redux-wrapper';

const AuthSlice = createSlice({
  name: 'ESBFINANCE-AUTH',
  initialState,
  reducers: {
    authSetToken: (state, action) => {
      return {
        ...state,
        ...action.payload.data,
        isLogin: true,
        action: action.type,
      };
    },
    authSetListMenu: (state, action) => {
      return {
        ...state,
        listMenu: action.payload,
        isLogin: true,
        action: action.type,
      };
    },
    authSetLogin: (state, action) => {
      return {
        ...state,
        userData: action.payload,
        isLogin: true,
        action: action.type,
      };
    },
    authLogout: (state, action) => {
      return {
        ...state,
        userData: {
          userid: null,
          username: '',
          userfullname: '',
          useremail: '',
          usertype: '',
          token: '',
          dept_code: ''
        },
        listMenu: [],
        token: {
          refresh_token: '',
          token_type: '',
          access_token: '',
          expires_in: 0,
          error_description: 'null',
          error: 'null',
        },
        isLogin: false,
        action: action.type,
      };
    },
  },
  extraReducers: {
    [HYDRATE]: (state, action) => {
      return {
        ...state,
        ...action.payload.auth,
      };
    },
  },
});

export const { name, actions, reducer } = AuthSlice;

import { createSlice } from '@reduxjs/toolkit';
import initialState from './InitialState';

const AuthSlice = createSlice({
  name: 'BACKOFFICE-CUSTOMER',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload,
    }),
  },
});

export const { name, actions, reducer } = AuthSlice;

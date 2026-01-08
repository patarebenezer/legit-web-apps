import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const DepartementCategoryManagementSlice = createSlice({
  name: 'BACKOFFICE-DEPARTEMENT-MANAGEMENT',
  initialState,
  reducers: {
    brandGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = DepartementCategoryManagementSlice

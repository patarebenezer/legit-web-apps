import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const ManagementCenterWmsSlice = createSlice({
  name: 'BACKOFFICE-MASTER-MANAGEMENT-CENTER',
  initialState,
  reducers: {
    managementCenterGetList: (state, action) => ({
      ...state,
      filter: action.payload
    })
  }
})

export const { name, actions, reducer } = ManagementCenterWmsSlice

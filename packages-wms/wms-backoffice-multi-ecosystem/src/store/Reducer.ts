import { createSlice } from '@reduxjs/toolkit'
import initialState from './InitialState'

const MultiEcosystemSlice = createSlice({
  name: 'BACKOFFICE-MULTI-ECOSYSTEM',
  initialState,
  reducers: {
    toggleChangeSiteModal: state => {
      state.isChangeSiteModalOpen = !state.isChangeSiteModalOpen
    },
    setChangeSiteButtonDisableState: (state, action) => {
      state.isChangeSiteButtonDisabled = action.payload
    },
    setSiteList: (state, action) => {
      state.siteList = action.payload
    },
    setSelectedSite: (state, action) => {
      state.selectedSite = action.payload
    }
  }
})

export const { name, actions, reducer } = MultiEcosystemSlice

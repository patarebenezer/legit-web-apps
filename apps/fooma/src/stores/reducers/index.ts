import { combineReducers } from '@reduxjs/toolkit'
import { reducer as BootstrapReducer } from '@bootstraps/stores'
import { CoreutilsReducer } from '@fooma/utils'

const rootReducers = combineReducers({
  bootstrap: BootstrapReducer,
  auth: CoreutilsReducer
})

export default rootReducers

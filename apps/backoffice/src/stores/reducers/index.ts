import { combineReducers } from '@reduxjs/toolkit'
import { reducer as BootstrapReducer } from '@bootstraps/stores'

import { CoreAuthReducer } from '@backoffice/auth'

const rootReducers = combineReducers({
  bootstrap: BootstrapReducer,
  auth: CoreAuthReducer
})

export default rootReducers

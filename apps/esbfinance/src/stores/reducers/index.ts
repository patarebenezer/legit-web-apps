import { combineReducers } from '@reduxjs/toolkit'
import { reducer as BootstrapReducer } from '@bootstraps/stores'
import { CoreAuthReducer } from '@esbfinance/auth'
import { CoreDisbursementReducer } from '@esbfinance/disbursement'

const rootReducers = combineReducers({
  bootstrap: BootstrapReducer,
  auth: CoreAuthReducer,
  disbursement: CoreDisbursementReducer,
})

export default rootReducers

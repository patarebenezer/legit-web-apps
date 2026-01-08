import { combineReducers } from '@reduxjs/toolkit'
import { reducer as BootstrapReducer } from '@bootstraps/stores'
import { CoreTransferPicklistReducer } from '@wms-backoffice/transfer-picklist'
import { CoreMiscOutReducer } from '@wms-backoffice/misc-out'
import { CoreAuthReducer } from '@backoffice/auth'
import { CoreMultiEcosystemReducer } from '@wms-backoffice/multi-ecosystem'

const rootReducers = combineReducers({
  bootstrap: BootstrapReducer,
  auth: CoreAuthReducer,
  transferPicklist: CoreTransferPicklistReducer,
  miscOut: CoreMiscOutReducer,
  multiEcosystem: CoreMultiEcosystemReducer
})

export default rootReducers

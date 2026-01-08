import { reducer as CoreArActivityReducer, actions as CoreArActivityActions } from './store/Reducer'
import * as ICoreArActivityTypes from './types/index'
import * as CoreArActivityServices from './service/index'
import CoreArActivityPage from 'src/pages/table'
import CoreEditArActivityPage from 'src/pages/detail'
import CoreAddArActivityPage from 'src/pages/add'
import CoreManualTriggerPage from 'src/pages/manualTrigger'

export {
  CoreArActivityReducer,
  CoreArActivityActions,
  ICoreArActivityTypes,
  CoreArActivityServices,
  CoreArActivityPage,
  CoreEditArActivityPage,
  CoreAddArActivityPage,
  CoreManualTriggerPage
}

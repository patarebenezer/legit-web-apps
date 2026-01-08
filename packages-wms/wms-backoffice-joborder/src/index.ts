import { reducer as CoreJobOrderReducer, actions as CoreJobOrderActions } from './store/Reducer'
import * as ICoreJobOrderTypes from './types/index'
import * as CoreJobOrderServices from './service/index'
import CoreJobOrderPage from './pages/index'
import CoreAddJobOrderPage from './pages/add'
import CoreUpdateJobOrderPage from './pages/edit'
import CoreDetailJobOrderPage from './pages/detail'

export {
  CoreJobOrderReducer,
  CoreJobOrderActions,
  ICoreJobOrderTypes,
  CoreJobOrderServices,
  CoreJobOrderPage,
  CoreAddJobOrderPage,
  CoreUpdateJobOrderPage,
  CoreDetailJobOrderPage
}

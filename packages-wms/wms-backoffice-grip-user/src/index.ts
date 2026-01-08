import { reducer as CoreGripUserReducer, actions as CoreGripUserActions } from './store/Reducer'
import * as ICoreGripUserTypes from './types/index'
import * as CoreGripUserServices from './service/index'
import CoreGripUserPage from './pages/index'
import CoreAddGripUserPage from './pages/add'
import CoreEditGripUserPage from './pages/edit'

export {
  CoreGripUserReducer,
  CoreGripUserActions,
  ICoreGripUserTypes,
  CoreGripUserServices,
  CoreGripUserPage,
  CoreAddGripUserPage,
  CoreEditGripUserPage
}

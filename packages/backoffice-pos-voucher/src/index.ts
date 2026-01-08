import { reducer as CorePOSVoucherReducer, actions as CorePOSVoucherActions } from './store/Reducer'
import * as CorePOSVoucherServices from './service/index'
import * as ICorePOSVoucherTypes from './types/index'
import CorePOSVoucherPage from './pages/index'
import CoreAddPOSVoucherPage from './pages/add'
import CoreEditPOSVoucherPage from './pages/edit'
import CoreInjectPOSVoucherPage from './pages/inject'
import CoreHistoryPOSVoucherPage from './pages/history'

export {
  CorePOSVoucherReducer,
  CorePOSVoucherActions,
  CorePOSVoucherServices,
  ICorePOSVoucherTypes,
  CorePOSVoucherPage,
  CoreHistoryPOSVoucherPage,
  CoreAddPOSVoucherPage,
  CoreInjectPOSVoucherPage,
  CoreEditPOSVoucherPage
}

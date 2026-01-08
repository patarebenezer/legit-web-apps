import { reducer as CoreVoucherReducer, actions as CoreVoucherActions } from './store/Reducer'
import * as CoreVoucherServices from './service/index'
import * as ICoreCoinsManagementTypes from './types/index'
import CoreVoucherPage from './pages/index'
import CoreAddVoucherPage from './pages/add'
import CoreHistoryVoucherPage from './pages/history'
import CoreEditVoucherPage from './pages/edit'

export {
  CoreVoucherReducer,
  CoreVoucherActions,
  CoreVoucherServices,
  ICoreCoinsManagementTypes,
  CoreVoucherPage,
  CoreAddVoucherPage,
  CoreHistoryVoucherPage,
  CoreEditVoucherPage
}

import {
  reducer as CoreVoucherBundleManagementReducer,
  actions as CoreVoucherBundleManagementActions
} from './store/Reducer'
import * as CoreVoucherBundleManagementServices from './service/index'
import * as ICoreVoucherBundleManagementTypes from './types/index'
import CoreVoucherBundlePage from './pages/index'
import CoreAddVoucherBundlePage from './pages/add'
import CoreEditVoucherBundlePage from './pages/edit'

export {
  CoreVoucherBundleManagementReducer,
  CoreVoucherBundleManagementActions,
  CoreVoucherBundleManagementServices,
  ICoreVoucherBundleManagementTypes,
  CoreVoucherBundlePage,
  CoreAddVoucherBundlePage,
  CoreEditVoucherBundlePage
}

import { reducer as CoreCustomerReducer, actions as CoreCustomerActions } from './store/Reducer'
import * as ICoreCustomerTypes from './types/index'
import * as CoreCustomerServices from './service/index'
import CoreCustomerPage from './pages/index'
import CoreAddCustomerPage from './pages/add'
import CoreUpdateCustomerPage from './pages/edit'
import CoreDetailCustomerPage from './pages/detail'

export {
  CoreCustomerReducer,
  CoreCustomerActions,
  ICoreCustomerTypes,
  CoreCustomerServices,
  CoreCustomerPage,
  CoreAddCustomerPage,
  CoreUpdateCustomerPage,
  CoreDetailCustomerPage
}

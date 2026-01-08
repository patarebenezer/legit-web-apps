import { reducer as CoreCustomerGroupReducer, actions as CoreCustomerGroupActions } from './store/Reducer'
import * as ICoreCustomerGroupTypes from './types/index'
import * as CoreCustomerGroupServices from './service/index'
import CoreCustomerGroupPage from './pages/index'
import CoreAddCustomerGroupPage from './pages/add'
import CoreEditCustomerGroupPage from './pages/edit'

export {
  CoreCustomerGroupReducer,
  CoreCustomerGroupActions,
  ICoreCustomerGroupTypes,
  CoreCustomerGroupServices,
  CoreCustomerGroupPage,
  CoreAddCustomerGroupPage,
  CoreEditCustomerGroupPage
}

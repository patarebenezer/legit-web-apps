import { reducer as CoreSalesOrderReducer, actions as CoreSalesOrderActions } from './store/Reducer'
import * as ICoreSalesOrderTypes from './types/index'
import * as CoreSalesOrderServices from './service/index'
import CoreSalesOrderPage from './pages/index'
import CoreSalesOrderAddPage from './pages/add'
import CoreSalesOrderDetailPage from './pages/detail'
import CoreSalesOrderEditPage from './pages/edit'

export {
  CoreSalesOrderReducer,
  CoreSalesOrderActions,
  ICoreSalesOrderTypes,
  CoreSalesOrderServices,
  CoreSalesOrderPage,
  CoreSalesOrderAddPage,
  CoreSalesOrderEditPage,
  CoreSalesOrderDetailPage
}

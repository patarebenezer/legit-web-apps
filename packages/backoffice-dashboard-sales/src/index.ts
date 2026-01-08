import { reducer as CoreDashboardSalesReducer, actions as CoreDashboardSalesActions } from './store/Reducer'
import * as ICoreDashboardSalesTypes from './types/index'
import * as CoreDashboardSalesServices from './service/index'
import CoreDashboardSales from './pages/index'

export {
  CoreDashboardSalesReducer,
  CoreDashboardSalesActions,
  ICoreDashboardSalesTypes,
  CoreDashboardSalesServices,
  CoreDashboardSales as CoreDashboardSalesPage
}

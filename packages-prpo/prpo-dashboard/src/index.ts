import { reducer as CoreBrandReducer, actions as CoreBrandActions } from './store/Reducer'

import * as CoreBrandServices from './service/index'

import CoreCostAnalysisPage from './pages/cost-analysis'
import CorePurchaseOrderCyclePage from './pages/purchase-order-cycle'
import CoreTotalSpendPage from './pages/total-spend'
import CoreVendorPerformancePage from './pages/vendor-performance'
import CoreItemVendorMappingPage from './pages/item-vendor-mapping'

export {
  CoreBrandReducer,
  CoreBrandActions,
  CoreBrandServices,
  CoreCostAnalysisPage,
  CoreTotalSpendPage,
  CoreVendorPerformancePage,
  CorePurchaseOrderCyclePage,
  CoreItemVendorMappingPage
}

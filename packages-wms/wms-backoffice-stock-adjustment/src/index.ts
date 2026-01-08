import { reducer as CoreStockAdjustmentReducer, actions as CoreStockAdjustmentActions } from './store/Reducer'
import * as ICoreStockAdjustmentTypes from './types/index'
import * as CoreStockAdjustmentServices from './service/index'
import CoreStockAdjustmentPage from './pages/index'
import CoreStockAdjustmentPageAdd from './pages/add'
import CoreStockAdjustmentPageDetail from './pages/detail'
import CoreStockAdjustmentPageEdit from './pages/edit'
import CoreStockAdjustmentPageProcess from './pages/process'

export {
  CoreStockAdjustmentReducer,
  CoreStockAdjustmentActions,
  ICoreStockAdjustmentTypes,
  CoreStockAdjustmentServices,
  CoreStockAdjustmentPage,
  CoreStockAdjustmentPageAdd,
  CoreStockAdjustmentPageDetail,
  CoreStockAdjustmentPageEdit,
  CoreStockAdjustmentPageProcess
}

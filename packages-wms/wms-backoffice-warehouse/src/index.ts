import { reducer as CoreWarehouseReducer, actions as CoreWarehouseActions } from './store/Reducer'
import * as ICoreWarehouseTypes from './types/index'
import * as CoreWarehouseServices from './service/index'
import CoreWarehousePage from './pages/index'
import CoreAddWarehousePage from './pages/add'
import CoreUpdateWarehousePage from './pages/edit'
import CoreDetailWarehousePage from './pages/detail'

export {
  CoreWarehouseReducer,
  CoreWarehouseActions,
  ICoreWarehouseTypes,
  CoreWarehouseServices,
  CoreWarehousePage,
  CoreAddWarehousePage,
  CoreUpdateWarehousePage,
  CoreDetailWarehousePage
}

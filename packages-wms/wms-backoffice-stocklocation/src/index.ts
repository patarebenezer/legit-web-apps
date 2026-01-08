import { reducer as CoreStockLocationReducer, actions as CoreStockLocationActions } from './store/Reducer'
import * as ICoreStockLocationTypes from './types/index'
import * as CoreStockLocationServices from './service/index'
import CoreAddStockLocationPage from './pages/add'
import CoreUpdateStockLocationPage from './pages/edit'
import CoreStockLocationPage from './pages/index'

export {
  CoreStockLocationReducer,
  CoreStockLocationActions,
  ICoreStockLocationTypes,
  CoreStockLocationServices,
  CoreAddStockLocationPage,
  CoreUpdateStockLocationPage,
  CoreStockLocationPage
}

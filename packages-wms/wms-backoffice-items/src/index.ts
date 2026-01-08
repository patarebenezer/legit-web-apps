import { reducer as CoreItemsReducer, actions as CoreItemsActions } from './store/Reducer'
import * as ICoreItemsTypes from './types/index'
import * as CoreItemsServices from './service/index'
import CoreItemsPage from './pages/index'
import CoreAddItemsPage from './pages/add'
import CoreEditItemsPage from './pages/edit'
import CoreDetailItemsPage from './pages/detail'

export {
  CoreItemsReducer,
  CoreItemsActions,
  ICoreItemsTypes,
  CoreItemsServices,
  CoreItemsPage,
  CoreAddItemsPage,
  CoreEditItemsPage,
  CoreDetailItemsPage
}

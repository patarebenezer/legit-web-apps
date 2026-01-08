import { reducer as CoreProductCodeReducer, actions as CoreProductCodeActions } from './store/Reducer'
import * as ICoreProductCodeTypes from './types/index'
import * as CoreProductCodeServices from './service/index'
import CoreProductCodePage from './pages/index'
import CoreAddProductCodePage from './pages/add'
import CoreUpdateProductCodePage from './pages/edit'

export {
  CoreProductCodeReducer,
  CoreProductCodeActions,
  ICoreProductCodeTypes,
  CoreProductCodeServices,
  CoreProductCodePage,
  CoreAddProductCodePage,
  CoreUpdateProductCodePage
}

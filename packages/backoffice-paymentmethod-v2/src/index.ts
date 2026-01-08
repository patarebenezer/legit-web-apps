// import { reducer as CoreProductReducer, actions as CoreProductActions } from './store/Reducer'
import * as CorePaymentMethodServices from './service/index'
import CorePaymentMethodPage from './pages/index'
import CoreAddPaymentMethodPage from './pages/add'
import CoreEditPaymentMethodPage from './pages/edit'
import * as ICorePaymentMethodTypes from './types/index'

export {
  CorePaymentMethodPage,
  CoreAddPaymentMethodPage,
  ICorePaymentMethodTypes,
  CoreEditPaymentMethodPage,
  CorePaymentMethodServices
}

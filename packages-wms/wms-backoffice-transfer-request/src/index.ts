import { reducer as CoreTransferRequestReducer, actions as CoreTransferRequestActions } from './store/Reducer'
import * as ICoreTransferRequestTypes from './types/index'
import * as CoreTransferRequestServices from './service/index'
import CoreTransferRequestPage from './pages/index'
import CoreAddTransferRequestPage from './pages/add'
import CoreDetailTransferRequestPage from './pages/detail'
import CoreUpdateTransferRequestPage from './pages/edit'

export {
  CoreTransferRequestReducer,
  CoreTransferRequestActions,
  ICoreTransferRequestTypes,
  CoreTransferRequestServices,
  CoreTransferRequestPage,
  CoreAddTransferRequestPage,
  CoreDetailTransferRequestPage,
  CoreUpdateTransferRequestPage
}

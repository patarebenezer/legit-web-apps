import { reducer as CoreContentManagementReducer, actions as CoreContentManagementActions } from './store/Reducer'
import * as CoreContentManagementServices from './service/index'
import * as ICoreContentManagementTypes from './types/index'
import CoreContentPage from './pages/index'
import CoreAddContentPage from './pages/add'
import CoreEditContentPage from './pages/edit'

export {
  CoreContentManagementReducer,
  CoreContentManagementActions,
  CoreContentManagementServices,
  ICoreContentManagementTypes,
  CoreContentPage,
  CoreAddContentPage,
  CoreEditContentPage
}

import { reducer as CoreCoinsManagementReducer, actions as CoreCoinsManagementActions } from './store/Reducer'
import * as CoreCoinsManagementServices from './service/index'
import * as ICoreCoinsManagementTypes from './types/index'
import CoreCoinsManagementPage from './pages/index'
import CoreAddProgramCoinsManagementPage from './pages/add'
import CoreHistoryCoinsManagementPage from './pages/history'
import CoreEditProgramCoinsManagementPage from './pages/edit'

export {
  CoreCoinsManagementReducer,
  CoreCoinsManagementActions,
  CoreCoinsManagementServices,
  ICoreCoinsManagementTypes,
  CoreCoinsManagementPage,
  CoreAddProgramCoinsManagementPage,
  CoreHistoryCoinsManagementPage,
  CoreEditProgramCoinsManagementPage
}

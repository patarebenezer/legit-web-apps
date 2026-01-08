import {
  reducer as CoreDepartementCategoryManagementReducer,
  actions as CoreDepartementCategoryManagementActions
} from './store/Reducer'
import * as ICoreDepartementCategoryManagementTypes from './types/index'
import * as CoreDepartementCategoryManagementServices from './service/index'
import CoreDepartementCategoryManagementPage from './pages/index'
import CoreDepartementCategoryManagementAddPage from './pages/add'
import CoreUpdateDepartementCategoryManagementPage from './pages/edit'

export {
  CoreDepartementCategoryManagementReducer,
  CoreDepartementCategoryManagementActions,
  CoreDepartementCategoryManagementPage,
  CoreDepartementCategoryManagementAddPage,
  CoreUpdateDepartementCategoryManagementPage,
  ICoreDepartementCategoryManagementTypes,
  CoreDepartementCategoryManagementServices
}

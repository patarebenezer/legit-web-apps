import { reducer as SitesReducer, actions as SitesActions } from './store/Reducer'
import * as ISitesTypes from './types/index'
import * as SitesServices from './service/index'
import SitesPage from './pages/index'
import SitesEditPage from './pages/edit'
import SitesDetailPage from './pages/detail'
import SitesAddPage from './pages/add'

export {
  SitesReducer,
  SitesAddPage,
  SitesActions,
  ISitesTypes,
  SitesServices,
  SitesPage,
  SitesDetailPage,
  SitesEditPage
}

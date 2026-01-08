import { reducer as CoreTokenReducer, actions as CoreTokenActions } from './store/Reducer'
import * as ICoreTokenTypes from './types/index'
import * as CoreTokenServices from './service/index'
import CoreTokenPage from './pages/index'
import CoreEditTokenPage from './pages/edit'
import CoreHistoryPresalePage from './pages/historypresale'
import CoreEditPresalePage from './pages/editpresale'
import CoreAddTokenPage from './pages/add'
import CoreAddPresaleTokenPage from './pages/addpresale'
import CoreTopUpTokenPage from './pages/topUp'
import CoreRefundTokenPage from './pages/refund'
import CorePresaleTokenPage from './pages/presale'
import CoreWinnerPresalePage from './pages/winner'

export {
  CoreTokenReducer,
  CoreTokenActions,
  ICoreTokenTypes,
  CoreTokenServices,
  CoreTokenPage,
  CoreEditTokenPage,
  CoreHistoryPresalePage,
  CoreEditPresalePage,
  CoreAddTokenPage,
  CoreAddPresaleTokenPage,
  CoreTopUpTokenPage,
  CoreRefundTokenPage,
  CorePresaleTokenPage,
  CoreWinnerPresalePage
}

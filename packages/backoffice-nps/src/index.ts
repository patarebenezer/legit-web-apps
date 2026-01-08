import { reducer as CoreNPSReducer, actions as CoreNPSActions } from './store/Reducer'
import * as CoreNPSServices from './service/index'
import * as ICoreNPSTypes from './types/index'
import CoreNPSPage from './pages/table/index'
import CoreGeneralSurveyPage from './pages/table/indexGeneral'
import CoreAddNPSPage from './pages/add/index'
import CoreAddGeneralSurveyPage from './pages/add/indexGeneral'
import CoreViewNPSPage from './pages/detail/index'
import CoreViewGeneralSurveyPage from './pages/detail/indexGeneral'

export {
  CoreNPSReducer,
  CoreNPSActions,
  CoreGeneralSurveyPage,
  CoreAddGeneralSurveyPage,
  CoreViewGeneralSurveyPage,
  CoreNPSServices,
  ICoreNPSTypes,
  CoreNPSPage,
  CoreAddNPSPage,
  CoreViewNPSPage
}

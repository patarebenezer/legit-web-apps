import { reducer as CoreDemandPlannerReducer, actions as CoreDemandPlannerActions } from './store/Reducer'
// import * as ICoreDemandPlannerTypes from './types/index'
// import * as CoreDemandPlannerServices from './service/index'
import CoreDemandPlannerPage from './pages/index'
import CoreDemandPlannerGenerateForecastPage from './pages/generateForecast'
import CoreDemandPlannerAnalyzeForecastPage from './pages/analyzeForecast'
import CoreDemandPlannerGeneratedForecastHistoryDetailPage from './pages/generatedForecastHistoryDetail'
import CoreDemandPlannerAnalyzeForecastHistoryDetailPage from './pages/analyzeForecastHistoryDetail'

export {
  CoreDemandPlannerGenerateForecastPage,
  CoreDemandPlannerAnalyzeForecastPage,
  CoreDemandPlannerGeneratedForecastHistoryDetailPage,
  CoreDemandPlannerAnalyzeForecastHistoryDetailPage,
  CoreDemandPlannerReducer,
  CoreDemandPlannerActions,
  // ICoreDemandPlannerTypes,
  // CoreDemandPlannerServices,
  CoreDemandPlannerPage
}

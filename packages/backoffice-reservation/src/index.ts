import { reducer as CoreReservationReducer, actions as CoreReservationActions } from './store/Reducer'
import * as ICoreReservationTypes from './types/index'
import * as CoreReservationServices from './service/index'
import CoreReservationPage from './pages/table/index'
import CoreRecomendationReservationPage from './pages/recomendation/index'
import CoreViewReservationPage from './pages/view/index'

export {
  CoreReservationReducer,
  CoreReservationActions,
  ICoreReservationTypes,
  CoreReservationServices,
  CoreReservationPage,
  CoreRecomendationReservationPage,
  CoreViewReservationPage
}

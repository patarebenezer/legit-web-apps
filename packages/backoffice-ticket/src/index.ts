import { reducer as CoreTicketReducer, actions as CoreTicketActions } from './store/Reducer'
import * as ICoreTicketTypes from './types/index'
import * as CoreTicketServices from './service/index'
import CoreTicketPage from './pages/table/index'
import CoreEditTicketPage from './pages/detail/index'
import CoreAddTicketPage from './pages/add/index'
import CoreCheckInTicketPage from './pages/check-in/index'
import CoreAddTicketingPage from './pages/add-ticketing/index'
import CoreEditTicketingPage from './pages/detail-ticketing/index'

export {
  CoreTicketReducer,
  CoreTicketActions,
  ICoreTicketTypes,
  CoreTicketServices,
  CoreTicketPage,
  CoreEditTicketPage,
  CoreAddTicketPage,
  CoreCheckInTicketPage,
  CoreAddTicketingPage,
  CoreEditTicketingPage
}

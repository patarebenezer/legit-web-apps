import { reducer as CoreEventReducer, actions as CoreEventActions } from './store/Reducer'
import * as ICoreEventTypes from './types/index'
import * as CoreEventServices from './service/index'
import CoreEventPage from './pages/index'
import CoreAddEventPage from './pages/add'
import CoreEditEventPage from './pages/edit'

export {
  CoreEventReducer,
  CoreEventActions,
  ICoreEventTypes,
  CoreEventServices,
  CoreEventPage,
  CoreAddEventPage,
  CoreEditEventPage
}

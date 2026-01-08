import { reducer as CoreNotificationReducer, actions as CoreNotificationActions } from './store/Reducer'
import * as ICoreNotificationTypes from './types/index'
import * as CoreNotificationServices from './service/index'
import CoreNotificationPage from './pages/index'
import CoreEditNotificationPage from './pages/edit'
import CoreAddNotificationPage from './pages/add'

export {
  CoreNotificationReducer,
  CoreNotificationActions,
  ICoreNotificationTypes,
  CoreNotificationServices,
  CoreNotificationPage,
  CoreEditNotificationPage,
  CoreAddNotificationPage
}

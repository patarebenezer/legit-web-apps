import { reducer as CoreShortVideoReducer, actions as CoreShortVideoActions } from './store/Reducer'
import * as CoreShortVideoServices from './service/index'
import * as ICoreShortVideoTypes from './types/index'
import CoreShortVideoPage from './pages/index'
import CoreAddShortVideoPage from './pages/add'
import CoreEditShortVideoPage from './pages/edit'
import CoreHistoryShortVideoPage from './pages/history'

export {
  CoreShortVideoReducer,
  CoreShortVideoActions,
  CoreShortVideoServices,
  ICoreShortVideoTypes,
  CoreShortVideoPage,
  CoreAddShortVideoPage,
  CoreEditShortVideoPage,
  CoreHistoryShortVideoPage
}

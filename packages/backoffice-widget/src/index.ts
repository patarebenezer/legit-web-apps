import { reducer as CoreWidgetReducer, actions as CoreWidgetActions } from './store/Reducer'
import * as ICoreWidgetTypes from './types/index'
import * as CoreWidgetServices from './service/index'
import CoreWidgetPage from './pages/index'
import CoreEditWidgetPage from './pages/edit'
import CoreBundleWidgetPage from './pages/bundle'

export {
  CoreWidgetReducer,
  CoreWidgetActions,
  ICoreWidgetTypes,
  CoreWidgetServices,
  CoreWidgetPage,
  CoreEditWidgetPage,
  CoreBundleWidgetPage
}

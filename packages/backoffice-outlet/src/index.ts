import { reducer as CoreOutletReducer, actions as CoreOutletActions } from './store/Reducer'
import * as ICoreOutletTypes from './types/index'
import * as CoreOutletServices from './service/index'
import CoreOutletPage from './pages/index'
import CoreAddOutletPage from './pages/add'
import CoreEditOutletPage from './pages/editOutlet'
import CoreEditBussinessHourPage from './pages/editBussinessHour'
import CoreEditProductPage from './pages/editProduct'
import CoreEditPickupSchedulePage from './pages/editPickupSchedule'
import CoreEditWhatsappMessage from './pages/editWhatsappMessage'

export {
  CoreOutletReducer,
  CoreOutletActions,
  ICoreOutletTypes,
  CoreOutletServices,
  CoreOutletPage,
  CoreEditOutletPage,
  CoreEditBussinessHourPage,
  CoreEditProductPage,
  CoreAddOutletPage,
  CoreEditPickupSchedulePage,
  CoreEditWhatsappMessage
}

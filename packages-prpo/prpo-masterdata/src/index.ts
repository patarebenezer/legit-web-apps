import { reducer as CoreBrandReducer, actions as CoreBrandActions } from './store/Reducer'

import * as CoreBrandServices from './service/index'

import CoreItemPage from './pages/item/index'
import CoreVendorPage from './pages/vendor/index'
import CoreOutletPage from './pages/outlet/index'
import CoreMatrixPage from './pages/matrix/index'
import CoreVendorContractPage from './pages/vendor-contract/index'

export { CoreBrandReducer, CoreBrandActions, CoreBrandServices, CoreItemPage, CoreVendorPage, CoreVendorContractPage, CoreOutletPage, CoreMatrixPage }

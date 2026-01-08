import { reducer as utilsReducer, actions as utilActions } from './store/index'
import { HttpClient } from './utils/httpClient'
import { HttpPrpoClient } from './utils/httpPrpoClient'
import { HttpDev } from './utils/httpDev'
import * as CoreUtilsNumbro from './utils/numbro'

import * as Cookies from './utils/cookie'

export { HttpPrpoClient, utilsReducer, utilActions, HttpClient, HttpDev, Cookies, CoreUtilsNumbro }

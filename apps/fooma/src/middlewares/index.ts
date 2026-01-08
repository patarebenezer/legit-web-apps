// /* eslint-disable no-unsafe-finally */
// import { RootState } from '@configs/Store'
// import { CoreUtilsHttpClient } from '@fooma/utils'
// import { AnyAction } from '@reduxjs/toolkit'
// import { size } from 'lodash'
// import { Middleware } from './types'
// import { CoreUtilsCookies } from '@fooma/utils'

// const { HttpClient } = CoreUtilsHttpClient

// const createAxiosAuthMiddleware: Middleware<RootState, AnyAction> = () => next => event => {
//   HttpClient.interceptors.request.use(config => {
//     const access_token = CoreUtilsCookies.getCookie('access_token')
//     config.baseURL = process.env.NEXT_PUBLIC_BASE_URL

//     /**
//      * add middleware bearer token
//      */

//     if (size(access_token) > 20 && config.url?.toString() !== 'order/session') {
//       config!.headers!['Authorization'] = 'Bearer ' + access_token
//     }
//     return config
//   })

//   return next(event)
// }

// export default createAxiosAuthMiddleware

export {}

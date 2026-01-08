/* eslint-disable no-unsafe-finally */
import * as Odoo from '@odoo/utils'
import { AxiosError } from 'axios'
import notification from '@utils/notification'

import { CoreAuthActions } from '@odoo/auth'
import { store } from '@configs/store'
import NProgress from 'nprogress'

type IErrorParse = {
  status: number
  message: string
}

function createAxiosAuthMiddleware() {
  return ({ getState }: any) =>
    (next: any) =>
    (action: any) => {
      // #region show alert success and warningg

      if (action.type === Odoo.utilActions.UtilsShowAlert.type) {
        const { type, msg } = action.payload
        // notification({ type: 'success', text: 'message' });
        notification({ type, text: msg })
      }
      // #endregion

      Odoo.HttpClient.interceptors.request.use((request: any) => {
        const auth = getState().auth
        request.baseURL = process.env.NEXT_PUBLIC_BASE_URL
        // inject token
        if (auth.isLogin) {
          request.headers['Authorization'] = `Bearer ${auth.data.access_token}`
        }
        return request
      })

      Odoo.HttpClient.interceptors.response.use(
        (response: any) => {
          return response
        },
        (error: any) => {
          const originalRequest = error.config
          const errMessage = JSON.stringify((error as AxiosError)?.response?.data)
          const errorParse: IErrorParse = JSON.parse(errMessage)

          if (errorParse?.message) {
            //TODO blm tau cara nangkep error status code selain 200 di react query
            notification({ type: 'error', text: errorParse?.message })
          }

          if (error?.response?.data?.error?.message) {
            notification({ type: 'error', text: error?.response?.data?.error?.message })
          }

          if (error.response?.status === 401 && !originalRequest._retry) {
            NProgress.start()
            notification({ type: 'error', text: 'Token Expired', delay: 1000 })
            store.dispatch(CoreAuthActions.authLogout({}))
            window.location.href = '/login'
            if (window.location.pathname === '/login') {
              NProgress.done()
            }
          }
        }
      )
      return next(action)
    }
}

const axiosAuth = createAxiosAuthMiddleware()

export default axiosAuth

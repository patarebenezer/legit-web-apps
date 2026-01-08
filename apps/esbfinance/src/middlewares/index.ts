/* eslint-disable no-unsafe-finally */
import * as EsbFinanceUtils from '@esbfinance/utils'
import { AxiosError } from 'axios'
import notification from '@utils/notification'

import { CoreAuthActions } from '@esbfinance/auth'
import { store } from '@configs/store'

type IErrorParse = {
  status: number
  message: string
}

function createAxiosAuthMiddleware() {
  return ({ getState }: any) =>
    (next: any) =>
      (action: any) => {
        // #region show alert success and warningg

        if (action.type === EsbFinanceUtils.utilActions.UtilsShowAlert.type) {
          const { type, msg } = action.payload
          // notification({ type: 'success', text: 'message' });
          notification({ type, text: msg })
        }
        // #endregion

        EsbFinanceUtils.HttpClient.interceptors.request.use((request: any) => {
          const auth = getState().auth
          const pathProuter = window.location.pathname.split('/')[2] === 'login'
          // inject token
          if (auth.isLogin && pathProuter) {
            request.headers['Authorization'] = `Bearer ${auth.userData.token}`
          }
          return request
        })

        EsbFinanceUtils.HttpClient.interceptors.response.use(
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
              store.dispatch(CoreAuthActions.authLogout({}))
            }
          }
        )
        return next(action)
      }
}

const axiosAuth = createAxiosAuthMiddleware()

export default axiosAuth

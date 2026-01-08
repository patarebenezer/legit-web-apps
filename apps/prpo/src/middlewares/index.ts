/* eslint-disable no-unsafe-finally */
import * as PrpoUtils from '@prpo/utils'
import { AxiosError } from 'axios'
import notification from '@utils/notification'

import { CoreAuthActions } from '@prpo/auth'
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

      if (action.type === PrpoUtils.utilActions.UtilsShowAlert.type) {
        const { type, msg } = action.payload
        // notification({ type: 'success', text: 'message' });
        notification({ type, text: msg })
      }
      // #endregion

      PrpoUtils.HttpClient.interceptors.request.use((request: any) => {
        const auth = getState().auth
        // inject token
        if (auth.isLogin) {
          request.headers['Authorization'] = `Bearer ${auth?.userData?.token}`
        }
        if (auth.rfq_token.key === '/rfq-approval-confirmation') {
          request.headers['Authorization'] = `Bearer ${auth?.rfq_token?.token}`
        }
        return request
      })

      PrpoUtils.HttpClient.interceptors.response.use(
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

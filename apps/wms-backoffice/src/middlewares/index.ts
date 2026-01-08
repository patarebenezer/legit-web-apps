/* eslint-disable no-unsafe-finally */
import * as BackOfficeUtils from '@backoffice/utils'
import { AxiosError } from 'axios'
import notification from '@utils/notification'
import { toTitleCaseSentence } from '@utils/commons'

import { CoreAuthActions } from '@backoffice/auth'
import { store } from '@configs/stores'

type IErrorParse = {
  status: number
  message: string
}

function createAxiosAuthMiddleware() {
  return ({ getState }: any) =>
    (next: any) =>
    (action: any) => {
      //refresh token
      let isAlreadyFetchingAccessToken = false
      let isFetchingRefreshtoken = false

      let subscribers: any = []

      const resetTokenAndReattemptRequest = async (
        error: any,
        Email: string,
        refreshToken: string,
        deviceId: string
      ) => {
        try {
          const { response: errorResponse } = error

          const retryOriginalRequest = new Promise(resolve => {
            addSubscriber((AccessToken: string) => {
              errorResponse.config.headers.Authorization = `Bearer ${AccessToken}`
              errorResponse.config.headers.KEY = 'RETRY-FROM-REFRESH-TOKEN' // flag
              resolve(BackOfficeUtils.HttpClient(errorResponse.config))
            })
          })

          if (!isAlreadyFetchingAccessToken) {
            isAlreadyFetchingAccessToken = true
            const response = await BackOfficeUtils.HttpClient.post('/api/v1/auth/refreshToken', {
              id: Email,
              refreshToken,
              deviceId
            })

            const accessToken = response?.data?.data?.token?.access_token ?? ''

            if (accessToken !== '') {
              isAlreadyFetchingAccessToken = false
              isFetchingRefreshtoken = false

              store.dispatch(CoreAuthActions.updateToken(response.data.data.token))
              onAccessTokenFetched(accessToken)

              return retryOriginalRequest
            }
            if (!accessToken) {
              isAlreadyFetchingAccessToken = false
              isFetchingRefreshtoken = false
              return Promise.reject(error)
            }
          }
          return retryOriginalRequest
        } catch (err: any) {
          const _error: AxiosError = err
          if (_error?.config?.url === '/api/v1/auth/refreshToken') {
            // block request token biar gak request lg
            isAlreadyFetchingAccessToken = true
            store.dispatch(CoreAuthActions.authLogout({}))
            return Promise.reject(err)
          }
          isAlreadyFetchingAccessToken = false
          isFetchingRefreshtoken = false
          return Promise.reject(err)
        }
      }

      const onAccessTokenFetched = (accessToken: string) => {
        subscribers.forEach((callback: any) => callback(accessToken))
        subscribers = [] // reset
      }

      const addSubscriber = (_callback: any) => {
        subscribers.push(_callback)
      }
      // #region show alert success and warning
      if (action.type === BackOfficeUtils.utilActions.UtilsShowAlert.type) {
        const { type, msg } = action.payload
        // notification({ type: 'success', text: 'message' });
        notification({ type, text: msg })
      }
      // #endregion

      BackOfficeUtils.HttpClient.interceptors.request.use((request: any) => {
        const auth = getState().auth

        request.baseURL = process.env.NEXT_PUBLIC_BASE_URL

        // inject token
        if (auth.isLogin && request?.url !== '/api/v1/auth/refreshToken') {
          request.headers['Authorization'] = `Bearer ${auth.token.access_token}`
        }
        return request
      })

      BackOfficeUtils.HttpClient.interceptors.response.use(
        (response: any) => {
          return response
        },
        (error: any) => {
          const {
            userData: { email, deviceId },
            token: { refresh_token }
          } = getState().auth
          // store.dispatch(CoreAuthActions.authLogout({}))
          const originalRequest = error.config

          const errMessage = JSON.stringify((error as AxiosError)?.response?.data)

          if (errMessage && !error.isErrorMessageToasted) {
            const errorParse: IErrorParse = JSON.parse(errMessage)

            if (errorParse?.message) {
              error.isErrorMessageToasted = true
              //TODO blm tau cara nangkep error status code selain 200 di react query
              notification({ type: 'error', text: toTitleCaseSentence(errorParse?.message) })
            }
          }

          // if (error.response?.status === 401 && !originalRequest._retry) {
          //   store.dispatch(CoreAuthActions.authLogout({}))
          // }
          // #region refresh token
          // const originalRequest = errorParseOriginal.config
          // console.log('originalRequest>>', errorParseOriginal)
          if (error.response?.status === 401 && !originalRequest._retry && !isFetchingRefreshtoken) {
            originalRequest._retry = true
            isFetchingRefreshtoken = true

            resetTokenAndReattemptRequest(error, email, refresh_token, deviceId)
          } else {
            return Promise.reject(error)
          }
          // #endregion
        }
      )

      return next(action)
    }
}

const axiosAuth = createAxiosAuthMiddleware()

export default axiosAuth

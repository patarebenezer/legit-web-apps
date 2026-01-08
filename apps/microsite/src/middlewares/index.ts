/* eslint-disable no-unsafe-finally */
import { HttpClient } from '@utils/httpClient'
import { size } from 'lodash'
import Router from 'next/router'

function createAxiosAuthMiddleware() {
  return ({ getState }: any) =>
    (next: any) =>
    (action: any) => {
      const auth = getState().bootstrap
      if (size(auth.step1.token) > 10) {
        /**
         * add middleware bearer token
         */
        HttpClient.defaults.headers.common['Authorization'] = `Bearer ${auth.step1.token}`
      }
      HttpClient.interceptors.request.use(request => {
        // const { url, data } = request;

        // Sentry.setContext(url, { data: JSON.stringify(data) });
        return request
      })
      HttpClient.interceptors.response.use(
        response => {
          // const { url, data } = response;
          // Sentry.setContext(url, { data });
          return response
        },
        error => {
          const originalRequest = error.config
          if (error.response?.status === 401 && !originalRequest._retry) {
            return Router.replace('/')
            //remove token trigger in bootstrap
          }
        }
      )
      return next(action)
    }
}

const axiosAuth = createAxiosAuthMiddleware()

export default axiosAuth

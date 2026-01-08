import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios'
import * as Constant from '@/utils/constants'

export const HttpClientFooma = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest'
  }
})

export interface IAPIResponse<T = any> {
  dataProduct?: any
  favorite?: any
  dataCategory?: any
  data: T
  message: string
  status: 200 | 400 | 300 | 500
}

export async function getData(url: string, config = {}) {
  return await HttpClientFooma.get(url, { ...config }).then(response => response)
}

export async function postData(url: string, data = {}) {
  return await HttpClientFooma.post(url, { ...data }).then(response => response)
}

export async function patchData(url: string, data = {}) {
  return await HttpClientFooma.patch(url, { ...data }).then(response => response)
}

export async function deleteData(url: string, data = {}) {
  return await HttpClientFooma.delete(url, { ...data }).then(response => response)
}

export async function putData(url: string, data = {}) {
  return await HttpClientFooma.put(url, { ...data }).then(response => response)
}

// const onRequest = (config: AxiosRequestConfig): AxiosRequestConfig => {
const onRequest = (config: any) => {
  config.baseURL = Constant?.baseUrl

  return config
}

const onRequestError = (error: AxiosError): Promise<AxiosError> => {
  // console.error(`[request error] [${JSON.stringify(error)}]`);
  return Promise.reject(error)
}

const onResponse = (response: AxiosResponse): AxiosResponse => {
  // console.info(`[response] [${JSON.stringify(response)}]`);

  return response
}

const onResponseError = (error: AxiosError): Promise<AxiosError> => {
  // console.log(`[response error] [${JSON.stringify(error)}]`);

  // const res = JSON.stringify(error)

  // const errorParseOriginal = JSON.parse(res)
  // const errMessage = JSON.stringify((error as AxiosError)?.response?.data)
  // // const errorParse: IErrorParse = JSON.parse(errMessage)

  return Promise.reject(error)
}

export function setupInterceptorsTo(axiosInstance: AxiosInstance): AxiosInstance {
  axiosInstance.interceptors.request.use(onRequest, onRequestError)
  axiosInstance.interceptors.response.use(onResponse, onResponseError)

  return axiosInstance
}

setupInterceptorsTo(HttpClientFooma)

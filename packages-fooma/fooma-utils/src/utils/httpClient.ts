import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios'
import { getCookie } from './cookie'

export const HttpClient = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Cache-Control': 'no-store'
  }
})

// type IErrorParse = {
//   status: number
//   message: string
// }

export interface IAPIResponse<T = any> {
  dataProduct?: any
  favorite?: any
  dataCategory?: any
  data: T
  message: string
  status: 200 | 400 | 300 | 500
}

export async function getData(url: string, config = {}) {
  return await HttpClient.get(url, { ...config }).then(response => response)
}

export async function postData(url: string, data = {}) {
  return await HttpClient.post(url, { ...data }).then(response => response)
}

export async function patchData(url: string, data = {}) {
  return await HttpClient.patch(url, { ...data }).then(response => response)
}

export async function deleteData(url: string, data = {}) {
  return await HttpClient.delete(url, { ...data }).then(response => response)
}

export async function putData(url: string, data = {}) {
  return await HttpClient.put(url, { ...data }).then(response => response)
}

// const onRequest = (config: AxiosRequestConfig): AxiosRequestConfig => {
const onRequest = (config: any) => {
  // console.info(`[request] [${JSON.stringify(config)}]`);
  config.baseURL = process.env.NEXT_PUBLIC_BASE_URL

  const access_token = getCookie('access_token')
  // config.headers.Authorization = `Bearer Sogbk8vnbSoscr1MU5oiLVYv6bhsr4TJ`
  if (config.url?.toString() !== 'order/session') {
    config!.headers!['Authorization'] = 'Bearer ' + access_token
  }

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

setupInterceptorsTo(HttpClient)

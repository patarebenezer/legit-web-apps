/* eslint-disable no-return-await */
import axios from 'axios'

export const HttpClient = axios.create({
  timeout: 10000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Cache-Control': 'no-store'
  },
  baseURL: process.env.NEXT_PUBLIC_BASE_URL
})

HttpClient.interceptors.request.use(request => {
  console.log('>>> Request', request)
  return request
})

HttpClient.interceptors.response.use(
  response => {
    console.log('<<< Response:', response)
    return response
  },
  error => {
    console.log('*** ', error)
    return Promise.reject(error)
  }
)

export async function getData(url: string, config = {}) {
  return await HttpClient.get(url, { ...config }).then(response => response?.data)
}

export async function postData(url: string, data = {}) {
  return await HttpClient.post(url, { ...data }).then(response => response?.data)
}

export async function patchData(url: string, data = {}) {
  return await HttpClient.patch(url, { ...data }).then(response => response?.data)
}

export async function deleteData(url: string, data = {}) {
  return await HttpClient.delete(url, { ...data }).then(response => response.data)
}

export async function putData(url: string, data = {}) {
  return await HttpClient.put(url, { ...data }).then(response => response.data)
}

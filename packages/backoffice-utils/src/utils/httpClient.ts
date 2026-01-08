import axios from 'axios'
const BASE_URL_PARTNERSHIP = 'https://partnership.labstech.asia'

export const HttpClient = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest'
  }
})

export const HttpClientPartnership = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest'
  },
  baseURL: BASE_URL_PARTNERSHIP
})

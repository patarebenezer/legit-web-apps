import axios from 'axios'
const BASE_URL = 'https://odoo-middleware.ismaya.id:2053'

export const HttpClient = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest'
  },
  baseURL: BASE_URL
})

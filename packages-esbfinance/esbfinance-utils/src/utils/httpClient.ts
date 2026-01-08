import axios from 'axios'
// const BASE_URL = 'http://175.106.10.146:5677';
// const BASE_URL = 'http://175.106.10.146:5682';
const BASE_URL = 'https://financeops.ismaya.id:2053'

export const HttpClient = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest'
  },
  baseURL: BASE_URL
})

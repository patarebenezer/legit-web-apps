import axios from 'axios'
// const BASE_URL = 'http://175.106.10.146:5677';
// const BASE_URL = 'http://175.106.10.146:5682';
// const BASE_URL = 'http://175.106.10.146:5991'
// const BASE_URL = 'https://financeops.labstech.asia:2053'
// const BASE_URL = 'http://localhost:4000'
const BASE_URL = 'http://7ffa-110-136-32-218.ap.ngrok.io'

export const HttpDev = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest'
  },
  baseURL: BASE_URL
})

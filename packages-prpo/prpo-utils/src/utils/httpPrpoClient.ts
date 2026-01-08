import axios from 'axios'
// const BASE_URL = 'http://175.106.10.146:5677';
// const BASE_URL = 'http://175.106.10.146:5682';
// const BASE_URL = 'http://localhost:3010'
const BASE_URL = 'http://175.106.10.146:5992'

export const HttpPrpoClient = axios.create({
  timeout: 325000,
  headers: {
    'X-Requested-With': 'XMLHttpRequest'
  },
  baseURL: BASE_URL
})

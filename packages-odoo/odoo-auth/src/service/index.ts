// import sha256 from 'crypto-js/sha256'
// import * as utils from '@odoo/utils'
// import axios from 'axios'
// const BASE_URL = 'https://api.mantis.id/api/v1'

// const options = {
//   headers: {
//     Accept: 'application/json',
//     'Content-Type': 'application/json'
//   },
//   method: 'POST'
// }

// export const HttpClient = axios.create({
//   timeout: 325000,
//   headers: {
//     'X-Requested-With': 'XMLHttpRequest'
//   },
//   baseURL: BASE_URL
// })

// export const signInApi = (payload: any) => {
//   console.log('checking payload sign in api ', payload)
//   const signature = JSON.stringify(payload).replace(/:/g, '=').replace(/ /g, '')
//   console.log('checking payload sign in api ', signature)

//   utils.HttpClient.defaults.headers.common = {
//     Signature: sha256(signature.replace(/"/g, '')).toString()
//   }
//   // return HttpClient.post(`/backoffice/user/login`, payload);
//   return utils.HttpClient.post(`/backoffice/user/login`, payload)
// }

// export const forgotPassApi = (payload: any) => {
//   const signature = JSON.stringify(payload).replace(/:/g, '=').replace(/ /g, '')
//   // HttpClient.defaults.headers.common = {
//   //   Signature: sha256(signature.replace(/"/g, "")).toString()
//   // };

//   return fetch(`${BASE_URL}/backoffice/user/resetPassword`, {
//     ...options,
//     body: payload
//   })
// }

// export const signOutApi = (payload: any) => {
//   const { accessToken, ...data } = payload
//   return fetch(`${BASE_URL}backoffice/user/logout`, data)
// }

// export const inquireUserRoleInfoApi = (payload: any) => {
//   const { accessToken, ...data } = payload
//   return fetch(`${BASE_URL}/report/userInfo/inquireUserRoleInfo`, {
//     ...options,
//     body: payload
//   })
// }

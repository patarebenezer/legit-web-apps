import * as CoreUtilsHttpClientFooma from '@/utils/httpClientFooma'
import * as CoreUtilsHttpClient from '@/utils/httpClient'
import * as IParams from './types'

export const getCountryCodes = () => {
  return CoreUtilsHttpClientFooma.getData('/core/country')
}

export const postLogin = (params: IParams.IParamsLogin) => {
  return CoreUtilsHttpClient.postData('/login', params)
}

export const postOTP = (params: IParams.IParamsOTP) => {
  return CoreUtilsHttpClient.postData('/send-otp', params)
}

export const postRegister = (params: IParams.IParamsRegister) => {
  return CoreUtilsHttpClient.postData('/register-member', params)
}

export const postCheckedRegister = (params: IParams.IParamsCheckedRegister) => {
  return CoreUtilsHttpClient.postData('/check-registered', params)
}

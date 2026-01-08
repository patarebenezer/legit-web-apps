import * as CoreUtilsHttpClient from '@/utils/httpClient'
import * as IParams from './types'

export const getGuestQuestion = (params: IParams.IParamsGetGuestQuestion) => {
  return CoreUtilsHttpClient.getData(`/survey/guest/${params?.companyCode}/${params?.outletCode}/${params?.transId}`)
}

export const postGuestCustomerResponse = (params: IParams.IParamsGetCustomerResponse, memberCode: string | null) => {
  const url = memberCode ? `/survey/guest/customerResponse?memberCode=${memberCode}` : '/survey/guest/customerResponse'
  return CoreUtilsHttpClient.postData(url, params)
}

export const getGeneralQuestion = (params: IParams.IParamsGetGeneralQuestion) => {
  let parameter: string[] = []

  parameter.push(`generalSurveyId=${params?.generalSurveyId}`)
  parameter.push(`memberCode=${params?.memberCode}`)
  if (params?.salesNum) {
    parameter.push(`salesNum=${params?.salesNum}`)
  }

  return CoreUtilsHttpClient.getData(`/general/survey/public?${parameter?.join('&')}`)
}

export const postGeneralAnswer = (params: IParams.IParamsGeneralAnswer) => {
  return CoreUtilsHttpClient.postData(`/general/survey/public/answer`, params)
}

export const postGeneralAllAnswer = (params: IParams.IParamsGeneralAllAnswer) => {
  return CoreUtilsHttpClient.putData(`/general/survey/public`, params)
}

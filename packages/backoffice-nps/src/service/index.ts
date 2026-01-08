import * as utils from '@backoffice/utils'
import { IPropsListNPS, IPropsGeneral, IPropsNPS, IPropsUpdateNPS, IPropsList, IPropsGetListBrand } from '../types'

export const NPSOnRequestListTable = async (params: IPropsListNPS) => {
  return await utils.HttpClient.get('/api/v1/backoffice/survey', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const GeneralSurveyOnRequestListTable = async (params: IPropsListNPS) => {
  return await utils.HttpClient.get('/api/v1/backoffice/general/survey', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const NPSOnRequestAdd = async (params: IPropsNPS, status: string) => {
  return await utils.HttpClient.post(`/api/v1/backoffice/survey`, params, {
    params: {
      surveyStatus: status
    }
  })
}

export const NPSOnRequestAddV2 = async (params: IPropsNPS) => {
  return await utils.HttpClient.post(`/api/v1/backoffice/survey/insert`, params)
}

export const GeneralSurveyOnRequestAdd = async (params: IPropsGeneral) => {
  return await utils.HttpClient.post(`/api/v1/backoffice/general/survey`, params)
}

export const NPSOnrequestListTier = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tier', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const NPSOnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const NPSOnrequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const NPSOnrequestListCustomerGroup = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag/status?status=active')
}

export const NPSOnRequestUpdate = async (params: IPropsUpdateNPS, status: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/survey`, params, {
    params: {
      surveyStatus: status
    }
  })
}

export const NPSOnRequestUpdateV2 = async (params: IPropsUpdateNPS, surveyId: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/survey/update/${surveyId}`, params)
}

export const GeneralOnRequestUpdate = async (params: IPropsGeneral, surveyId: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/general/survey/${surveyId}`, params)
}

export const NPSOnRequestDetail = async (params: { surveyId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/survey/${params.surveyId}`)
}

export const NPSOnRequestDetailV2 = async (params: { surveyId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/survey/detail/${params.surveyId}`)
}

export const GeneralOnRequestDetail = async (params: { surveyId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/general/survey/${params.surveyId}`)
}

export const NPSOnRequestDetailCompletion = async (params: { surveyId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/survey/history/completion/${params.surveyId}`)
}

export const GeneralOnRequestDetailCompletion = async (params: { surveyId: string }) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/general/survey/completion/${params.surveyId}`)
}

export const NPSOnrequestExportList = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/survey/export/npsSurvey', { params, responseType: 'blob' })
}

export const GeneralOnrequestExportList = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/survey/export/generalSurvey', { params, responseType: 'blob' })
}

export const NPSOnrequestListQuestionType = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/survey/questionType/dropdown')
}

export const NPSOnRequestListTableHistory = async (params: IPropsListNPS, surveyId: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/survey/npsHistory/${surveyId}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const GeneralOnRequestListTableHistory = async (params: IPropsListNPS, surveyId: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/general/survey/history/${surveyId}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const NPSOnrequestExportListHistory = async (params: any, surveyId: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/survey/export/npsSurveyHistory/${surveyId}`, {
    params,
    responseType: 'blob'
  })
}

export const GeneralOnrequestExportListHistory = async (params: any, surveyId: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/survey/export/general/survey/${surveyId}`, {
    params,
    responseType: 'blob'
  })
}

export const GeneralSurveyOnrequestListContentNotification = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/notification/dropdown?type=SURVEY')
}

export const GeneralSurveyOnrequestListPopUp = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/notification/dropdown/autoPushNotification')
}

export const GeneralSurveyOnrequestListVoucher = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/dropdown/survey')
}

export const GeneralSurveyOnrequestListCoins = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/coin/active')
}

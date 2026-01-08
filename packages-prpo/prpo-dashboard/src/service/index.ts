import * as utils from '@prpo/utils'

export const mdVendorPerformanceGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetGRVendor`, {
    params
  })
}
export const mdVendorPerformanceGetResult = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetGRVendorResult`, {
    params
  })
}
export const mdTotalSpendGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetGRSpend`, {
    params
  })
}
export const mdTotalSpendGetResult = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetGRSpendResult`, {
    params
  })
}
export const mdTotalSpendGetListAdvance = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetGRSpendAdvancedSearch`, {
    params
  })
}
export const mdCostAnalysisGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetGRCostAnalysis`, {
    params
  })
}
export const mdCostAnalysisGetResult = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetGRCostAnalysisResult`, {
    params
  })
}
export const mdPurchaseOrderCycleGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/dashboard/GetPurchaseOrderCycle`, {
    params
  })
}
export const mdItemVendorMappingGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/ItemVendor/${params.site_code}`, {
    params
  })
}

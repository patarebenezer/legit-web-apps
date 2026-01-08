import * as utils from '@prpo/utils'

export const mdItemGetList = async (params: any, paramUrl: any) => {
  return await utils.HttpClient.get(`/api/MasterData/items/${paramUrl.site_code}/?whse_code=${paramUrl.whse_code}`, {
    params
  })
}

export const mdItemGetListAll = async (params: any, paramUrl: any) => {
  return await utils.HttpClient.get(`/api/masterdata/itemsall/${paramUrl.site_code}`, { params })
}

export const mdOutletGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/MasterData/warehouses`, { params })
}

export const mdVendorGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/MasterData/vendors`, { params })
}

export const mdMatrixGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/MasterData/approvalmatrix`, { params })
}

export const prItemGetListHead = async (params: any) => {
  return await utils.HttpClient.get(`/api/requisitions`, { params })
}

export const mdVendorContract = async (params: any) => {
  return await utils.HttpClient.get(`api/masterdata/vendors/contracts`, { params })
}

export const mdMatrixGetListUser = async () => {
  return await utils.HttpClient.get(`/api/user/GetUserDataListAll`)
}

export const updateMatrix = async (params: any) => {
  return await utils.HttpClient.post('/api/masterdata/approvalmatrix/update', params)
}

export const createVendor = async (params: any) => {
  return await utils.HttpClient.post('/api/masterdata/mastervendor/create', params)
}
export const updateVendor = async (params: any) => {
  return await utils.HttpClient.post('/api/masterdata/mastervendor/update', params)
}
export const deleteVendor = async (params: any) => {
  return await utils.HttpClient.post('/api/masterdata/mastervendor/delete', params)
}

export const createVendorContract = async (params: any) => {
  return await utils.HttpClient.post('/api/masterdata/vendors/contracts/create', params)
}
export const updateVendorContract = async (params: any) => {
  return await utils.HttpClient.post('/api/masterdata/vendors/contracts/update', params)
}
export const deleteVendorContract = async (params: any) => {
  return await utils.HttpClient.post('/api/masterdata/vendors/contracts/delete', params)
}

export const msTerms = async (params: any, site_code: string) => {
  return await utils.HttpClient.get(`/api/masterdata/terms/${site_code}`, { params })
}

export const msTaxes = async (params: any, site_code: string) => {
  return await utils.HttpClient.get(`/api/masterdata/taxes/${site_code}`, { params })
}

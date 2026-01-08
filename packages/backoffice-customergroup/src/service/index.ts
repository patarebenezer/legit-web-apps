import * as utils from '@backoffice/utils'
import {
  IPropsAddCustomerGroup,
  IPropsListCustomerGroup,
  IPropsGenerateCustomerList,
  IPropsDetailGroup,
  IPropsGetListBrand,
  IPropsGetListCategory,
  IPropsGetListPreferences,
  IPropsListGenerateCustomerGroup,
  IPropsUplpadCustomerList,
  IPropsListCustomerList,
  IPropsAddCustomer
} from '../types'

export const customerGroupOnrequestGetList = async (params: IPropsListCustomerGroup) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tag', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const customerGroupOnrequestAdd = async (params: IPropsAddCustomerGroup) => {
  return await utils.HttpClient.post('/api/v1/backoffice/tag', params)
}

export const OnrequestGenerateCustomerList = async (data: IPropsGenerateCustomerList) => {
  return await utils.HttpClient.post('/api/v1/backoffice/tag/userGenerated', data)
}

export const customerGroupOnrequestGetDetail = async (params: IPropsDetailGroup) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/tag/${params.groupID}`)
}

export const customerGroupOnrequestUpdate = async (params: IPropsAddCustomerGroup, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/tag/${id}`, params)
}

export const customerGroupOnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const customerGroupOnrequestListCategory = async (params: IPropsGetListCategory) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/inquireListCategory', params)
}

export const customerGroupOnrequestListCategoryOutlet = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/menuCategoryOutlet/inquireListMenuCategoryOutlet')
}

export const customerGroupOnrequestListPreferences = async (params: IPropsGetListPreferences) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/preference/inquireListPreference', params)
}

export const coinsOnRequestListCoinSummaryDetail = async (id: string, params: IPropsListGenerateCustomerGroup) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/tag/customerList/${id}`, {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const documentUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/imports', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const OnrequestUploadCustomerList = async (data: IPropsUplpadCustomerList) => {
  return await utils.HttpClient.post('/api/v1/backoffice/tag/upload', data)
}

export const customerListOnrequestGetList = async (params: IPropsListCustomerList) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const OnrequestAddCustomer = async (data: IPropsAddCustomer) => {
  return await utils.HttpClient.post('/api/v1/backoffice/tag/addCustomer', data)
}

export const deleteCustomerOnrequestList = async (params: any) => {
  return await utils.HttpClient.delete('/api/v1/backoffice/tag/deleteCustomer', {
    data: params
  })
}

export const customerGroupExport = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/user/export/tag', { params, responseType: 'blob' })
}

export const customerGroupExportGenerated = async (type: any, params: any) => {
  return await utils.HttpClient.post(`/api/v1/backoffice/user/export/userGenerated?type=${type}`, params, {
    responseType: 'blob'
  })
}

export const customerGroupExportDetail = async (groupID: string, params: any) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/user/export/customerList/${groupID}`, {
    params,
    responseType: 'blob'
  })
}
export const getListVoucher = async () => {
  return await utils.HttpClient.get('/api/v1/backoffice/voucher/dropdown/customerGroup?status=ACTIVE')
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/assets', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const customerGroupOnrequestGetDropdownContent = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/content/dropdown')
}

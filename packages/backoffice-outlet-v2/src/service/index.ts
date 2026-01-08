import * as utils from '@backoffice/utils'
import {
  IPropsListOutlet,
  IPropsAddOutlet,
  IPropsGetListBrand,
  IPropsUpdateOutlet,
  IPropsUpdateBussinessHours,
  IPropsDeleteOutlet,
  IPropsListProductByOutlet,
  IPropsListVariantByOutlet,
  IPropsListProductByVariant,
  IPropsInquireListBusinessHour,
  IPropsUpdateStockMenuVariant
} from '../types'

export const outletsV2OnrequestGetList = async (params: IPropsListOutlet) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/inquireListOutlet', params)
}

export const outletV2OnrequestMultipleBrand = async (id: number) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/brand/inquireListBrandsByOutletId/${id}`)
}

export const outletV2OnrequestAdd = async (params: IPropsAddOutlet) => {
  try {
    return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/addOutlet', params)
  } catch (error) {
    console.log('error>outletOnrequestAdd', error)
  }
}

export const outletV2OnrequestListBrandGroup = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/brand/inquireBrandGroup')
}

export const outletV2OnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/brand/inquireListBrand', params)
}

export const outletV2OnrequestDetail = async (id: number) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/outlet/${id}`)
}

export const outletV2OnrequestUpdate = async (params: IPropsUpdateOutlet) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/outlet/updateOutlet`, params)
}

export const outletOnrequestBussinessHour = async (params: IPropsInquireListBusinessHour) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/outlet/inquireListBusinessHour`, params)
}

export const outletV2OnrequestUpdateBussinessHours = async (params: IPropsUpdateBussinessHours) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/outlet/businessHour`, params)
}

export const outletV2OnrequestListTableProduct = async (outletId: number) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/outlet/${outletId}/inquireListProducts`)
}

export const outletV2OnRequestListProductByOutlet = async (params: IPropsListProductByOutlet) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/product/inquireListProductByOutlet', params)
}

export const outletV20nRequestListVariantByOutlet = async (params: IPropsListVariantByOutlet) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/variant/inquireListVariantByOutlet', params)
}

export const outletV20nRequestListProductByVariant = async (params: IPropsListProductByVariant) => {
  return await utils.HttpClient.post('api/outlet/v2/core/backoffice/product/inquireListProductByVariant', params)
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

export const outleV2tOnrequestDelete = async (params: IPropsDeleteOutlet) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/outlet/${params.outletId}`)
}

export const outletV2OnrequestListProvince = async (id: number | undefined) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/region/province/${id}`)
}
export const outletV2OnrequestListCity = async (id: number | undefined) => {
  return await utils.HttpClient.get(`api/outlet/v2/core/backoffice/region/city/${id}`)
}
export const outletV2OnrequestListDistrict = async (id: number | undefined) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/region/district/${id}`)
}
export const outletV2OnrequestListSubDistrict = async (id: number | undefined) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/region/subDistrict/${id}`)
}

export const fileUploader = async (params: File) => {
  let data = new FormData()
  data.append('file', params)
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/import/outlet', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const downloadTemplateOutlet = async (params: { type: string }) => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/import/outlet/template', {
    params,
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'application/json'
    },
    responseType: 'arraybuffer'
  })
}

export const getEnumInventoryLevel = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/inquireInventoryLevelType')
}

export const updateStockMenuVariant = async (payload: IPropsUpdateStockMenuVariant) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/updateStockMenuVariant', payload)
}

export const getEnumTimeZone = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/timezone')
}

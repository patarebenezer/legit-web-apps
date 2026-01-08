import * as utils from '@backoffice/utils'
import {
  IPropsListOutlet,
  IPropsAddOutlet,
  IPropsGetListBrand,
  IPropsUpdateOutlet,
  IPropsUpdateBussinessHours,
  IPropsDeleteOutlet,
  IFormInput,
  IDataWA
} from '../types'

export const OutletsOnrequestGetList = async (params: IPropsListOutlet) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletBrand', params)
}

export const outletOnrequestAdd = async (params: IPropsAddOutlet) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/addOutlet', params)
  } catch (error) {
    console.log('error>outletOnrequestAdd', error)
  }
}

export const outletOnrequestListBrandGroup = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/brand/inquireBrandGroup')
}

export const outletOnrequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const outletOnrequestDetail = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/outlet/${id}`)
}

export const outletOnrequestUpdate = async (params: IPropsUpdateOutlet) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/outlet/updateOutlet`, params)
}

export const outletOnrequestBussinessHour = async (outletId: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/outlet/${outletId}/businessHour`)
}

export const outletOnrequestUpdateBussinessHours = async (params: IPropsUpdateBussinessHours) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/outlet/updateOutletBusinessHour`, params)
}

export const outletOnrequestListTableProduct = async (outletId: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/outlet/${outletId}/inquireListProducts`)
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

export const pdfUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/assets', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>pdfUploader', error)
  }
}

export const outletOnrequestDelete = async (params: IPropsDeleteOutlet) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/outlet/${params.outletId}`)
}

export const outletOnrequestExportList = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/core/export/outlet', { params, responseType: 'blob' })
}

export const outletOnrequestUpdatePickupSchedule = async (params: IFormInput) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/outlet/pickUpSchedule`, params)
}

export const outletOnrequestUpdateWhatsappMessage = async (outletId: number, templateId: string, params: IDataWA) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/outlet/${outletId}/messageTemplate/${templateId}`, params)
}

export const outletOnrequestListMessageTemplate = async (outletId: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/outlet/${outletId}/messageTemplate`)
}

export const outletOnrequestDetailMessage = async (outletId: number, templateId: string) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/outlet/${outletId}/messageTemplate/${templateId}`)
}

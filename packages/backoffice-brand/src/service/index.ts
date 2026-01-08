import * as utils from '@backoffice/utils'
import { IPropsAddBrand, IPropsListBrand, IProsUpdateBrand, IPropsDeleteBrand, IPropsExportFile } from '../types'

export const branchOnrequestGetList = async (params: IPropsListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const brandOnrequestAdd = async (params: IPropsAddBrand) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/brand/addBrand', params)
  } catch (error) {
    console.log('error>brandOnrequestAdd', error)
  }
}

export const brandOnrequestListBrandGroup = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/brand/inquireBrandGroup')
}

export const brandOnrequestDetailBrandGroup = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/brand/${id}`)
}

export const branchOnrequestUpdateBrand = async (params: IProsUpdateBrand) => {
  return await utils.HttpClient.put('/api/v1/core/backoffice/brand/updateBrand', params)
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

export const brandOnrequestDelete = async (params: IPropsDeleteBrand) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/brand/${params.brandId}`)
}

export const brandOnRequestExportList = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/core/export/brand`, {
    params,
    responseType: 'blob'
  })
}

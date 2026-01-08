import * as utils from '@backoffice/utils'
import {
  IPropsListCategory,
  IPropsAddCategory,
  IPropsUpdateCategory,
  IPropsDeleteCategory,
  IPropsExportFile
} from '../types'

export const categoryOnrequestGetList = async (params: IPropsListCategory) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/inquireListCategory', params)
}

export const categorybrandOnrequestAdd = async (params: IPropsAddCategory) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/category/addCategory', params)
  } catch (error) {
    console.log('error>categoryOnrequestAdd', error)
  }
}

export const brandOnrequestListCategory = async () => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/brand/inquireBrandGroup')
}

export const brandOnrequestDetailCategory = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/category/${id}`)
}

export const categoryOnrequestUpdate = async (params: IPropsUpdateCategory) => {
  return await utils.HttpClient.put('/api/v1/core/backoffice/category/updateCategory', params)
}

export const categoryOnrequestDelete = async (params: IPropsDeleteCategory) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/category/${params.categoryId}`)
}

export const categoryOnrequestGetListGroupCategory = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/category/groupCategory')
}

export const categoryOnRequestExportList = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/core/export/category`, {
    params,
    responseType: 'blob'
  })
}

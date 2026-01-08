import * as utils from '@backoffice/utils'
import {
  IPropsListVariant,
  IPropsAddVariant,
  IPropsUpdateVariant,
  IPropsAddCategory,
  IPropsDeleteVariant
} from '../types'

export const variantOnrequestGetList = async (params: IPropsListVariant) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/variant/inquireListVariant', params)
}

export const variantOnrequestAdd = async (params: IPropsAddVariant) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/variant', params)
  } catch (error) {
    console.log('error>variantOnrequestAdd', error)
  }
}

export const categoryOnrequestAdd = async (params: IPropsAddCategory) => {
  try {
    return await utils.HttpClient.post('/api/v1/core/backoffice/variant/category', params)
  } catch (error) {
    console.log('error>categoryReqAdd', error)
  }
}

export const variantOnrequestListCategoryVariant = async () => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/variant/category/inquireListVariantCategories')
}

export const variantOnrequestDetailVariant = async (id: number) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/variant/${id}`)
}

export const variantOnrequestUpdate = async (params: IPropsUpdateVariant, id: number) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/variant/${id}`, params)
}

export const variantOnrequestDelete = async (params: IPropsDeleteVariant) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/variant/${params.variantId}`)
}

export const variantOnrequestExportListVariant = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/core/export/variant', { params, responseType: 'blob' })
}

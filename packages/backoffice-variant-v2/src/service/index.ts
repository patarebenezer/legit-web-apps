import * as utils from '@backoffice/utils'
import { IPropsListVariant, IPropsAddVariant, IPropsUpdateVariant, IPropsDeleteVariant } from '../types'

export const variantOnrequestGetList = async (params: IPropsListVariant) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/variant/inquireListVariant', params)
}

export const variantOnrequestAdd = async (params: IPropsAddVariant) => {
  try {
    return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/variant', params)
  } catch (error) {
    console.log('error>variantOnrequestAdd', error)
  }
}

export const variantOnrequestDetailVariant = async (variantId: number) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/variant/${variantId}`)
}

export const variantOnrequestUpdate = async (params: IPropsUpdateVariant, id: number) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/variant/${id}`, params)
}

export const variantOnrequestDelete = async (params: IPropsDeleteVariant) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/variant/${params.variantId}`)
}

export const getEnumInventoryLevel = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/inquireInventoryLevelType')
}

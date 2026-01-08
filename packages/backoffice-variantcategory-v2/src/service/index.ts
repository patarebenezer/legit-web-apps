import * as utils from '@backoffice/utils'
import { IGetListVariants, IGetVariants } from '../types'

export const vcOnGetVariantsCategory = async (params: IGetVariants) => {
  return await utils.HttpClient.post(
    `/api/outlet/v2/core/backoffice/variantCategory/inquireListVariantCategory`,
    params
  )
}

export const vcOnGetListVariant = async (params: IGetListVariants) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/variant/inquireListVariant`, params)
}

export const vcOnDetailVariantCategory = async (params: any) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/variantCategory/detailVariantCategory', params)
}

export const vcOnDeleteVariantCategory = async (params: any) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/variantCategory/terminateVariantCategory`, {
    data: params
  })
}

export const vcOnAddVariantCategory = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/variantCategory/submitVariantCategory`, params)
}

export const vcOnUpdateVariantCategory = async (params: any) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/variantCategory/updateVariantCategory`, params)
}

import * as utils from '@backoffice/utils'
import { IPropsListSalesMode, IPropsAddSalesMode, IPropsUpdateSalesMode, IPropsDeleteSalesMode } from '../types'

export const salesModeOnrequestGetList = async (params: IPropsListSalesMode) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/salesMode/inquireListSalesMode', params)
}

export const salesModeOnrequestAdd = async (params: IPropsAddSalesMode) => {
  try {
    return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/salesMode/submitSalesMode', params)
  } catch (error) {
    console.log('error>variantOnrequestAdd', error)
  }
}

export const variantOnrequestDetailVariant = async (id: number) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/variant/${id}`)
}

export const salesModeOnrequestUpdate = async (params: IPropsUpdateSalesMode) => {
  return await utils.HttpClient.put('/api/outlet/v2/core/backoffice/salesMode/updateSalesMode', params)
}

export const salesModeOnrequestDelete = async (params: IPropsDeleteSalesMode) => {
  return await utils.HttpClient.delete('/api/outlet/v2/core/backoffice/salesMode/terminateSalesMode', { data: params })
}

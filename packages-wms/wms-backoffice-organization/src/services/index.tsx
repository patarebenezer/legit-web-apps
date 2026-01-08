import * as utils from '@backoffice/utils'
import { IParamsListOrganization, IPayloadUpdateOrganization } from 'src/types'

export const getListOrganization = async (params: IParamsListOrganization) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/organization', { params })
}

export const updateOrganization = async (id: string, payload: IPayloadUpdateOrganization) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/organization/${id}`, payload)
}

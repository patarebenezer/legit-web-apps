import * as utils from '@backoffice/utils'
import { IParamsAddListRole, IParamsGetListRole, IParamsUpdateListRole } from 'src/types'

export const onGetListAccess = async () => {
  return await utils.HttpClient.get(`/api/outlet/v1/access/all/group`)
}

export const onGetListAllRole = async () => {
  return await utils.HttpClient.get(`/api/outlet/v1/role/all`)
}

export const onGetListRole = async (params: IParamsGetListRole) => {
  return await utils.HttpClient.get(`/api/outlet/v1/role`, { params })
}

export const onAddListRole = async (params: IParamsAddListRole) => {
  return await utils.HttpClient.post(`/api/outlet/v1/role`, params)
}

export const onGetDetailListRole = async (params: { id: string }) => {
  return await utils.HttpClient.get(`/api/outlet/v1/role/${params.id}`)
}

export const onUpdateListRole = async (params: IParamsUpdateListRole, id: string) => {
  return await utils.HttpClient.put(`/api/outlet/v1/role/${id}`, params)
}

export const onDeleteListRole = async (params: { id: string }) => {
  return await utils.HttpClient.delete(`/api/outlet/v1/role/${params.id}`)
}

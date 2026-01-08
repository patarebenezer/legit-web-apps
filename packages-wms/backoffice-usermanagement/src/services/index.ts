import * as utils from '@backoffice/utils'

import type {
  IPayloadAccess,
  IPayloadMutateAccess,
  IPayloadMutateRole,
  UserParams,
  CreateUserOffice,
  UpdateUserOffice,
  InquireListBrandV2Request,
  InquireListOutletV2Request,
  IPropsGetListBrand
} from '../types'

export const getListAccess = async (params: IPayloadAccess) => {
  return await utils.HttpClient.get('/api/v1/access', { params })
}

export const getAllListAccess = async () => {
  return await utils.HttpClient.get('/api/v1/access/all')
}

export const addAccess = async (params: IPayloadMutateAccess) => {
  return await utils.HttpClient.post('/api/v1/access', params)
}

export const getDetailAccess = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/access/${id}`)
}

export const updateAccess = async (id: string, params: IPayloadMutateAccess) => {
  return await utils.HttpClient.put(`/api/v1/access/${id}`, params)
}

export const deleteAccess = async (id: string) => {
  return await utils.HttpClient.delete(`/api/v1/access/${id}`)
}

// Role

export const getListRoles = async (params: IPayloadAccess) => {
  return await utils.HttpClient.get('/api/v1/role', { params })
}

export const getDetailRole = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/role/${id}`)
}

export const addRole = async (params: IPayloadMutateRole) => {
  return await utils.HttpClient.post('/api/v1/role', params)
}

export const getAllListRoles = async () => {
  return await utils.HttpClient.get('/api/v1/role/all')
}

export const updateRole = async (id: string, params: IPayloadMutateRole) => {
  return await utils.HttpClient.put(`/api/v1/role/${id}`, params)
}

export const deleteRole = async (id: string) => {
  return await utils.HttpClient.delete(`/api/v1/role/${id}`)
}

export const checkExistingRole = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/role/checkExisting', params)
}

// User

export const getListUserOffice = async (params: UserParams) => {
  return await utils.HttpClient.get('/api/v1/user', { params })
}

export const createUserOffice = async (params: CreateUserOffice) => {
  return await utils.HttpClient.post('/api/v1/user', params)
}

export const getDetailUserOffice = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/user/${id}`)
}

export const updateUserOffice = async (id: string, params: UpdateUserOffice) => {
  return await utils.HttpClient.put(`/api/v1/user/${id}`, params)
}

//dropdown warehouse
export const getDropdownWarehouse = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-list')
}

//dropdown brand
export const getDropdownBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

//dropdown outlet
export const getDropdownOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

//dropdown brand V2
export const getDropdownBrandV2 = async (params: InquireListBrandV2Request) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/brand/inquireListBrand', params)
}

//dropdwon outlet V2
export const getDropdownOutletV2 = async (params: InquireListOutletV2Request) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/inquireListOutlet', params)
}

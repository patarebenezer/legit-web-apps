import * as utils from '@backoffice/utils'

import type { IPropsAddUser, IPropsListUserWms, IPropsUpdateUser } from 'src/types'

export const userOnRequestGetList = async (params: IPropsListUserWms) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/user-office', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {}),
      ...(params.userCode ? { userCode: params.userCode } : {}),
      ...(params.userFullName ? { userFullName: params.userFullName } : {}),
      ...(params.roleId ? { roleId: params.roleId } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.status ? { status: params.status } : {})
    }
  })
}

export const userOnRequestGetMasterWarehouseList = async (search?: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-list', {
    params: { ...(search ? { search } : {}) }
  })
}

export const userOnRequestGetPersonaList = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/group-by-persona')
}

export const userOnRequestGetRoleList = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/role/all')
}

export const userOnRequestAdd = async (params: IPropsAddUser) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/user-office', params)
  } catch (error) {
    console.log('error>userOnRequestAdd', error)
  }
}

export const userOnRequestGetDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/user-office/${id}`)
}

export const userOnRequestUpdate = async (params: IPropsUpdateUser, id: string) => {
  try {
    return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/user-office/${id}`, params)
  } catch (error) {
    console.log('error>userOnRequestUpdate', error)
  }
}

export const userOnRequestGetDepartementList = async () => {
  return await utils.HttpClient.get('/api/outlet/v1/gripforce/department/list/partial')
}

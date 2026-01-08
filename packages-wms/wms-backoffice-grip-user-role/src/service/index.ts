import * as utils from '@backoffice/utils'
import { IPropsListUserRole, IPropsAddUserRole, IPropsUpdateUserRole } from 'src/types'

export const userRoleOnrequestGetList = async (params: IPropsListUserRole) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/role', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.name ? { name: params.name } : {}),
      ...(params.status ? { active: params.status === 'ACTIVE' ? true : false } : {})
    }
  })
}

export const userRoleOnrequestAdd = async (params: IPropsAddUserRole) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/role', params)
  } catch (error) {
    console.log('error>userRoleOnrequestAdd', error)
  }
}

export const userRoleOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/role/${id}`)
}

export const userRoleOnrequestUpdate = async (params: IPropsUpdateUserRole, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/role/${id}`, params)
}

export const userRoleOnrequestGetListAccess = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/access/all')
}

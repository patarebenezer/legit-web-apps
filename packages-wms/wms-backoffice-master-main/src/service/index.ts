import * as utils from '@backoffice/utils'
import { IPropsAddMasterMembership, IPropsListMasterMembership, IPropsUpdateMasterMembership } from '../types'

export const masterMembershipOnrequestGetList = async (params: IPropsListMasterMembership) => {
  return await utils.HttpClient.get('/api/v1/backoffice/tier', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const masterMembershipOnrequestAdd = async (params: IPropsAddMasterMembership) => {
  try {
    return await utils.HttpClient.post('/api/v1/backoffice/tier', params)
  } catch (error) {
    console.log('error>masterMembershipOnrequestAdd', error)
  }
}

export const masterMembershipOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/backoffice/tier/${id}`)
}

export const masterMembershipOnrequestUpdate = async (params: IPropsUpdateMasterMembership, id: string) => {
  return await utils.HttpClient.put(`/api/v1/backoffice/tier/${id}`, params)
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/assets', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

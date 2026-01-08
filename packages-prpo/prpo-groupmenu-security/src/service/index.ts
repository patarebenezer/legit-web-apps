import * as utils from '@prpo/utils'

export const mdGMSecurityGetList = async (role_id: any, page_id: any, params: any) => {
  return await utils.HttpClient.get(`/api/mappingauthobject/details/${role_id}/${page_id}`, { params })
}

export const roleGetList = async () => {
  return await utils.HttpClient.get(`/api/role`)
}

export const pageGetList = async () => {
  return await utils.HttpClient.get(`/api/page`)
}

export const updateGMSecurity = async (params: any) => {
  return await utils.HttpClient.post(`/api/mappingauthobject/save`, params)
}

import * as utils from '@backoffice/utils'
import { IParamsAddListUser, IParamsGetListUser, IParamsListOutlet } from 'src/types'

export const onGetListUser = async (params: IParamsGetListUser) => {
  return await utils.HttpClient.get(`/api/outlet/v1/user`, { params })
}

export const onAddUser = async (params: IParamsAddListUser) => {
  return await utils.HttpClient.post(`/api/outlet/v1/user`, params)
}

export const onGetDetailUser = async (params: { id: string }) => {
  return await utils.HttpClient.get(`/api/outlet/v1/user/${params.id}`)
}

export const onUpdateListUser = async (params: IParamsAddListUser, id: string) => {
  return await utils.HttpClient.put(`/api/outlet/v1/user/${id}`, params)
}

export const onDeleteListRole = async (params: { id: string }) => {
  return await utils.HttpClient.delete(`/api/outlet/v1/user/${params.id}`)
}

export const onListOutlet = async (params: IParamsListOutlet) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/outlet/inquireListOutlet`, params)
}

export const onGetListAllRole = async () => {
  return await utils.HttpClient.get(`/api/outlet/v1/role/all`)
}

export const fileUploader = async (params: File) => {
  let data = new FormData()
  data.append('file', params)
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/import/user', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const downloadTemplatePOSUser = async (params: { type: string }) => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/import/user/template', {
    params,
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'application/json'
    },
    responseType: 'arraybuffer'
  })
}

import * as utils from '@backoffice/utils'

export const onGetListMenuTag = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/tag/inquireListTag`, params)
}

export const onDetailMenuTag = async (params: any) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/tag/${params.id}`)
}

export const onDeleteMenuTag = async (params: any) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/tag/${params.id}`, {
    data: params
  })
}

export const onAddMenuTag = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/tag`, params)
}

export const onUpdateMenuTag = async (params: any, id: any) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/tag/${id}`, params)
}

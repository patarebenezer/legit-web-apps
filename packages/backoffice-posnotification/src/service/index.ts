import * as utils from '@backoffice/utils'

export const onGetListPosNotification = async (params: any) => {
  return await utils.HttpClient.post(
    `/api/outlet/v2/core/backoffice/posNotification/inquireListPOSNotification`,
    params
  )
}

export const onDeletePosNotification = async (params: any) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/posNotification/${params.id}`, {
    data: params
  })
}

export const onCreatePosNotification = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/posNotification`, params)
}

export const onGetDetailPosNotificationById = async (params: any) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/posNotification/${params.id}`)
}

export const onUpdatePosNotificationById = async (params: any) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/posNotification/${params.id}`, params)
}

export const onGetListOutletCount = async (params: any) => {
  return await utils.HttpClient.post(
    `/api/outlet/v2/core/backoffice/outlet/inquireListOutletByPOSNotificationId/${params.id}`,
    params
  )
}

export const onLoadGetListOutlet = async (params: any) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/outlet/inquireListOutlet`, params)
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

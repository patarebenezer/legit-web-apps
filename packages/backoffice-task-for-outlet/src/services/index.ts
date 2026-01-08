import * as utils from '@backoffice/utils'
import {
  CreateTaskForOutletParams,
  GetListBrandParams,
  GetListOutletByCampaignParams,
  GetListTaskForOutletByIdParams,
  GetListTaskForOutletParams,
  IPropsDeleteTask,
  IPropsGetListBrand,
  IPropsListOutlet,
  UpdateTaskForOutletParams
} from 'src/types'

export const getListBrand = async (params: GetListBrandParams) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const OutletsOnrequestGetList = async (params: IPropsListOutlet) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletBrand', params)
}

export const createTaskForOutlet = async (params: CreateTaskForOutletParams) => {
  return await utils.HttpClient.post(`/api/outlet/v1/outlet-campaign/task/backoffice`, params)
}

// export const getListTaskForOutlet = async (params: GetListTaskForOutletParams) => {
//   const searchParam = params.search ? `&search=${params.search}` : ''
//   return await utils.HttpClient.get(
//     `/api/outlet/v1/outlet-campaign/task/backoffice?pageIndex=${params?.pageIndex}&pageSize=${params?.pageSize}&orderBy=${params?.orderBy}&sortBy=${params?.sortBy}${searchParam}`
//   )
// }

export const getListTaskForOutlet = async (params: GetListTaskForOutletParams) => {
  return await utils.HttpClient.get(`/api/outlet/v1/outlet-campaign/task/backoffice`, { params })
}

export const getListTaskForOutletById = async (params: GetListTaskForOutletByIdParams) => {
  return await utils.HttpClient.post('/api/outlet/v1/outlet-campaign/task/backoffice', params)
}

export const getListOutletByCampaignId = async (params: GetListOutletByCampaignParams) => {
  return await utils.HttpClient.post(
    '/api/outlet/v1/outlet-campaign/campaign/backoffice/listCampaignOutletByCampaignId',
    params
  )
}

export const getDetailTaskForOutlet = async (params: string) => {
  return await utils.HttpClient.get(`/api/outlet/v1/outlet-campaign/task/backoffice/${params}`)
}

export const updateTaskForOutlet = async (id: string, params: UpdateTaskForOutletParams) => {
  return await utils.HttpClient.put(`/api/outlet/v1/outlet-campaign/task/backoffice/${id}`, params)
}

export const deleteTaskForOutlet = async (params: IPropsDeleteTask) => {
  return await utils.HttpClient.delete(`/api/outlet/v1/outlet-campaign/task/backoffice/${params.taskId}`)
}

export const taskForOutletOnRequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const taskForOutletOnRequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const getListBrandOutletById = async (id: string, params: any) => {
  return await utils.HttpClient.get(`/api/outlet/v1/outlet-campaign/task/backoffice/${id}/brand/list`, params)
}

export const uploadDocTask = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/imports', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.error('error>imageUploader', error)
  }
}

export const uploadFileTaskOutlet = async (params: any) => {
  try {
    let data = new FormData()
    data.append('idUrl', params.idUrl)
    return await utils.HttpClient.post('/api/outlet/v1/outlet-campaign/backoffice/import/task', data, {
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('error>imageUploader', error)
  }
}

export const downloadTaskForOutlet = async (params: any) => {
  const exportType = params?.exportType
  return await utils.HttpClient.post(
    `/api/outlet/v1/outlet-campaign/task/backoffice/exportTaskSummary?exportType=${
      exportType === 'EXCEL' ? 'EXCEL' : 'CSV'
    }&orderBy=desc&sortBy=createdAt`,
    {},
    { responseType: 'blob' }
  )
}

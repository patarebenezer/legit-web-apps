import * as utils from '@backoffice/utils'
import { IPropsList, IPropsGetListBrand, IPropsPopUpPWA, IPropsDeletePopUpPWA } from 'src/types'

export const popUpPWAOnRequestListTable = async (params: IPropsList) => {
  return await utils.HttpClient.get('/api/v1/core/backoffice/pwa/popUp', {
    params: {
      limit: params.limit,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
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
export const popUpPWAOnRequestListBrand = async (params: IPropsGetListBrand) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/brand/inquireListBrand', params)
}

export const popUpPWAOnRequestAdd = async (params: IPropsPopUpPWA) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/pwa/popUp', params)
}

export const popUpPWAOnrequestListOutlet = async (params: any) => {
  return await utils.HttpClient.post('/api/v1/core/backoffice/outlet/inquireListOutletByBrandIds', params)
}

export const popUpPWAOnRequestDetail = async (params: { id: string }) => {
  return await utils.HttpClient.get(`/api/v1/core/backoffice/pwa/popUp/${params.id}`)
}

export const popUpPWAOnRequestUpdate = async (params: IPropsPopUpPWA, id: string) => {
  return await utils.HttpClient.put(`/api/v1/core/backoffice/pwa/popUp/${id}`, params)
}

export const popUpOnrequestDelete = async (params: IPropsDeletePopUpPWA) => {
  return await utils.HttpClient.delete(`/api/v1/core/backoffice/pwa/popUp/${params.id}`)
}

export const popUpOnrequestExportList = async (params: any) => {
  return await utils.HttpClient.get('/api/v1/backoffice/core/export/pwa/popUp', {
    params,
    responseType: 'blob'
  })
}

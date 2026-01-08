import * as utils from '@backoffice/utils'
import {
  IPropsListSalesRecap,
  IPropsOrderDetail,
  IPropsExportFile,
  IPropsGetListOutlet,
  IPropsExportFileDetail
} from '../types'

export const salesOnrequestGetListSalesRecap = async (params: IPropsListSalesRecap) => {
  return await utils.HttpClient.post('/api/outlet/v1/pos/sales/inquireListSales', params)
}

export const salesOnrequestGetOrderDetail = async (params: IPropsOrderDetail) => {
  return await utils.HttpClient.post('/api/outlet/v1/pos/sales/salesDetail', params)
}

export const salesOnrequestExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.post('/api/outlet/v1/pos/sales/exportSales', params, {
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'application/json'
    },
    responseType: 'arraybuffer'
  })
}

export const salesRecapRequestGetListOutlet = async (params: IPropsGetListOutlet) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/inquireListOutlet', params)
}

export const salesOnrequestExportFileDetail = async (params: IPropsExportFileDetail) => {
  return await utils.HttpClient.post('/api/outlet/v1/pos/sales/exportSalesDetail', params, {
    headers: {
      Accept: 'application/octet-stream',
      'Content-Type': 'application/json'
    },
    responseType: 'arraybuffer'
  })
}

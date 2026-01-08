import * as utils from '@backoffice/utils'
import { IPropRequestListOutlet, IPropRequestAddPrinter, IPropRequestListPrinterKitchenDisplay } from '../types'

export const onRequestListOutlet = async (params: IPropRequestListOutlet) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/outlet/inquireListOutlet', params)
}

export const onRequestListPrinter = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/inquirePrinter')
}

export const onRequestListPrinterConnection = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/inquirePrinterConnection')
}

export const onRequestListPrinterMode = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/inquirePrinterMode')
}

export const onRequestListPrinterType = async () => {
  return await utils.HttpClient.get('/api/outlet/v2/core/backoffice/enum/inquirePrinterType')
}

export const onRequestAddPrinter = async (params: IPropRequestAddPrinter) => {
  try {
    return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/deviceDisplay', params)
  } catch (error) {
    console.log('error>onRequestAddPrinter', error)
  }
}

export const onRequestListPrinterKitchenDisplay = async (params: IPropRequestListPrinterKitchenDisplay) => {
  return await utils.HttpClient.post('/api/outlet/v2/core/backoffice/deviceDisplay/inquireListDeviceDisplay', params)
}

export const onRequestDelete = async (id: string) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/deviceDisplay/${id}`)
}

export const onRequestGetDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/deviceDisplay/${id}`)
}

export const onRequestUpdatePrinter = async (params: IPropRequestAddPrinter, id: string) => {
  try {
    return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/deviceDisplay/${id}`, params)
  } catch (error) {
    console.log('error>onRequestUpdatePrinter', error)
  }
}

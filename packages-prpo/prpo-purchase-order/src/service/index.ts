import * as utils from '@prpo/utils'
import {
  FormAddPrHead,
  FormAddPoLine,
  formUpdatePOStatus,
  IPropsSyncPo,
  IPropsSyncPoLines,
  IFormSyncAction,
  IPropsSyncScpPo,
  IFormSyncScpAction,
  IPropsSyncPoScpLines
} from 'src/types'

export const poReportGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/reporting/purchaseorders`, { params })
}

export const mdVendorGetList = async (params: any, siteCode: any) => {
  return await utils.HttpClient.get(`/api/masterdata/vendors/${siteCode}`, { params })
}

export const mdWarehouseGetList = async (params: any, site_code: any) => {
  return await utils.HttpClient.get(`/api/MasterData/warehouses/${site_code}`, { params })
}

export const mdItemGetList = async (params: any, site_code: any, whse_code: any) => {
  return await utils.HttpClient.get(`/api/masterdata/items/${site_code}/?whse_code=${whse_code}`, { params })
}

export const poItemGetListHead = async (params: any, site_code: string) => {
  return await utils.HttpClient.get(`/api/purchaseorders/headers/${site_code}`, { params })
}

export const msTerms = async (params: any, site_code: string) => {
  return await utils.HttpClient.get(`/api/masterdata/terms/${site_code}`, { params })
}

export const msTaxes = async (params: any, site_code: string) => {
  return await utils.HttpClient.get(`/api/masterdata/taxes/${site_code}`, { params })
}

export const updatePO = async (params: FormAddPrHead) => {
  const payload: any = {
    po_num: params.po_num,
    tax_code: params.tax_code,
    po_status: params.str_po_status,
    tax_amount: params.tax_amount,
    terms_code: params.terms,
    remarks: params.remarks,
    updated_by: params.updated_by
  }

  // 1 - Planned
  // 2 - Ordered
  // 3 - Filled
  // 4 - Completed

  payload.po_status =
    params.str_po_status === 'Planned'
      ? 1
      : params.str_po_status === 'Ordered'
      ? 2
      : params.str_po_status === 'Filled'
      ? 3
      : 4

  return await utils.HttpClient.post('/api/purchaseorders/update', payload)
}

export const updatePOLine = async (params: FormAddPoLine) => {
  return await utils.HttpClient.post('/api/purchaseorders/details/update', params)
}

export const reroutePo = async (params: any) => {
  return await utils.HttpClient.post('/api/purchaseorders/details/RerouteVendor', params)
}

export const updatePOStatus = async (params: formUpdatePOStatus) => {
  return await utils.HttpClient.post('/api/purchaseorders/updatepoheaderanddetails', params)
}

export const prReqGetList = async (params: any, site_code: any) => {
  return await utils.HttpClient.get(`/api/requisitions/converted/${site_code}`, { params })
}

export const poItemGetListLine = async (params: any) => {
  return await utils.HttpClient.get(`/api/purchaseorders/details/${params.po_num}`, { params })
}

export const poSyncList = async (params: IPropsSyncPo) => {
  return await utils.HttpClient.get(`/api/reporting/SyncPOSabreAndInfor`, { params })
}

export const poAutoApprovalList = async (params: any) => {
  return await utils.HttpClient.get(`/api/purchaseorders/headersautoapproval/${params.site_code}`, { params })
}

export const poLineAutoApprovalList = async (params: any) => {
  return await utils.HttpClient.get(`/api/purchaseorders/detailsautoapproval/${params.po_num}`, { params })
}

export const poSyncListLine = async (params: IPropsSyncPoLines) => {
  return await utils.HttpClient.get(`/api/reporting/SyncPOSabreAndInforDetail`, { params })
}

export const poSyncAction = async (params: IFormSyncAction) => {
  return await utils.HttpClient.post(
    `/api/reporting/SyncPOSabreAndInforAction?po_num_desc=${params.po_num_desc}&site_code=${params.site_code}`
  )
}

export const poSyncScpList = async (params: IPropsSyncScpPo) => {
  return await utils.HttpClient.get(`/api/reporting/SyncPOSabreAndSCP`, { params })
}

export const poSyncScpListLine = async (params: IPropsSyncPoScpLines) => {
  return await utils.HttpClient.get(`/api/reporting/SyncPOSabreAndSCPDetail`, { params })
}

export const poSyncScpAction = async (params: IFormSyncScpAction) => {
  return await utils.HttpClient.post(
    `/api/reporting/SyncPOSabreAndSCPAction?po_num_desc=${params.po_num_desc}&site_code=${params.site_code}`
  )
}

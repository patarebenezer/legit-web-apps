import * as utils from '@prpo/utils'
import {
  FormAddPrHead,
  FormAddPrHeadLine,
  FormSubmitPR,
  FormUpdatePrHeadLine,
  FormConvertPo,
  IMoqCheckAutoApproval,
  FormDeletePayload
} from 'src/types'

export const prItemGetListHead = async (params: any) => {
  // return await utils.HttpClient.get(`/api/requisitions/header/status`, { params })
  return await utils.HttpClient.get(`/api/requisitions/header/user`, { params })
}
export const prItemGetListLines = async (params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/details/${params.req_header_id}`, { params })
}

export const prConvertItemLines = async (params: any, id: any) => {
  return await utils.HttpClient.get(`/api/requisitions/details/${id}`, { params })
}

export const warehouseItemGetList = async () => {
  return await utils.HttpClient.get('/api/MasterData/warehouses')
}

export const requisitionSourceItemGetList = async () => {
  return await utils.HttpClient.get('/api/masterdata/requisitionsource')
}

export const addPrHead = async (params: FormAddPrHead) => {
  const payload = {
    document_date: `${params.date}T01:00:00.217Z`,
    whse_code: params.warehouse,
    req_source: params.req_source,
    site_code: params.site_code,
    status: true,
    req_status: 1,
    created_by: params.created_by
  }
  return await utils.HttpClient.post('/api/requisitions/header/create', payload)
}

export const addPrHeadLines = async (params: FormAddPrHeadLine) => {
  const payload = [
    {
      req_num: Number(params.requisition),
      req_line: Number(params.line),
      item_code: params.item,
      item_desc: params.item_desc,
      qty: Number(params.ordered),
      uom: params.order_type,
      vendor_code: params.vendor_code,
      vendor_price: 0,
      vendor_curr: 'IDR',
      discount: 0,
      whse_code: params.whse_code,
      due_date: params.due_date,
      req_source: params.req_source,
      remarks: params.remarks,
      subtotal_price: 0,
      created_by: params.created_by
      // vendor_price: Number(params.original_price_general),
      // discount: Number(params.discount),
      // subtotal_price: Number(params.original_price_general),
      // req_status: 1,
      // status: true,
    }
  ]
  return await utils.HttpClient.post('/api/requisitions/details/create', payload)
}

export const submitAutoApproval = async (params: any) => {
  return await utils.HttpClient.post('/api/requisitions/submit/autoapproval', params)
}

export const deletePrLines = async (params: FormDeletePayload) => {
  return await utils.HttpClient.post('/api/requisitions/DeleteRequesitionDetail', params)
}

export const updateVendor = async (params: FormUpdatePrHeadLine) => {
  const payload = [params]
  return await utils.HttpClient.put('/api/requisitions/details/update', payload)
}

export const submitPR = async (params: FormSubmitPR) => {
  return await utils.HttpClient.put('/api/requisitions/submit/N', params)
}

export const prReportGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/reporting/requesitions`, { params })
}

export const prHistoryGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/header/status`, { params })
}
export const uomGetList = async (siteCode?: string) => {
  return await utils.HttpClient.get(`/api/masterdata/uoms/${siteCode}`)
}
export const uomConversionsGetList = async (siteCode?: string, itemCode?: string) => {
  return await utils.HttpClient.get(`/api/masterdata/uomconversions/${siteCode}/?item_code=${itemCode}`)
}

export const mdItemGetList = async (params: any, paramUrl: any, whse_code: any) => {
  return await utils.HttpClient.get(`/api/masterdata/items/${paramUrl.site_code}/?whse_code=${whse_code}`, { params })
}

export const mdItemsuomGetList = async (params: any, paramUrl: any, whse_code: any) => {
  return await utils.HttpClient.get(`/api/masterdata/itemsuoms/${paramUrl.site_code}/?whse_code=${whse_code}`, {
    params
  })
}

export const mdVendorGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/vendors`, { params })
}

export const mdWarehouseGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/MasterData/warehouses`, { params })
}

export const mdWarehouseGetListBySite = async (params: any, site_code: any) => {
  return await utils.HttpClient.get(`/api/MasterData/warehouses/${site_code}`, { params })
}

export const convertPo = async (params: FormConvertPo) => {
  return await utils.HttpClient.post('/api/requisitions/lines/poconvert', params)
}

export const poItemGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/purchaseorders`, { params })
}
export const poItemGetListExsisting = async (params: any, site_code: any) => {
  return await utils.HttpClient.get(`/api/purchaseorders/headers/existing/${site_code}`, { params })
}

export const prReqApprovedGetList = async (params: any, site_code: any) => {
  return await utils.HttpClient.get(`/api/requisitions/approved/${site_code}`, { params })
}

export const prReqApprovedGetListTable = async (params: any, req_num: any, starting_line: any, end_line: any) => {
  return await utils.HttpClient.get(`/api/requisitions/approved/${req_num}/${starting_line}/${end_line}`, { params })
}

export const uploadBulkPR = async (val: any, siteCode: string) => {
  let data: any = new FormData()
  data.append('req_num', Number(val.req_num))
  data.append('site_code', siteCode)
  data.append('requestor', JSON.stringify(val.requestor))
  val.attachment.forEach((item: any) => {
    data.append(`file`, item[0])
  })
  return await utils.HttpClient.post(`/api/requisitions/UploadTemplatePR`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const masterItemByVendor = async (site_code: string, vendor_code: string, params: any) => {
  return await utils.HttpClient.get(`api/masterdata/itemsuoms/vendorcontract/${site_code}/${vendor_code}`, { params })
}

export const masterItemByVendorRank = async (params: any) => {
  return await utils.HttpClient.get(`/api/autoapproval/getItemVendorRank`, { params })
}

export const checkAutoApproval = async (payload: IMoqCheckAutoApproval) => {
  return await utils.HttpClient.post('/api/autoapprovalworkflow/CheckAutoApprovalWorkflowV2', payload)
}

export const getVendorPrice = async (vendor_code: string, params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/vendors/price/${vendor_code}`, { params })
}

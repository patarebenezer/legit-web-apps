import * as utils from '@prpo/utils'
import { FormCreateRfq, FormVendorSelect, FormVendorSelectList, headRfqAprroval, deleteLine } from 'src/types'

export const createRfq = async (params: FormCreateRfq) => {
  const payload = {
    site_code: params.site_code,
    due_date: params.due_date,
    req_num: Number(params.req_num),
    list_line: params.list_line,
    created_by: params.created_by
  }
  return await utils.HttpClient.post('/api/rfq/create', payload)
}

export const addRfq = async (params: FormCreateRfq) => {
  const payload = {
    site_code: params.site_code,
    due_date: params.due_date,
    req_num: Number(params.req_num),
    list_line: params.list_line,
    created_by: params.created_by,
    rfq_num: params.rfq_num
  }
  return await utils.HttpClient.post('/api/rfq/add', payload)
}

export const vendorSelect = async (params: FormVendorSelect) => {
  const payload = {
    site_code: params.site_code,
    rfq_num: params.rfq_num,
    rfq_line: params.rfq_line,
    rfq_vendor_id: params.rfq_vendor_id,
    updated_by: params.updated_by
  }
  return await utils.HttpClient.post('/api/rfq/vendor/select', payload)
}

export const vendorSelectList = async (params: FormVendorSelectList) => {
  const payload = {
    site_code: params.site_code,
    rfq_num: params.rfq_num,
    rfq_vendor_id_list: params.rfq_vendor_id_list,
    updated_by: params.updated_by
  }
  return await utils.HttpClient.post('/api/rfq/vendor/list/select', payload)
}

export const createRfqApproval = async (val: any, sitecode: string) => {
  let data: any = new FormData()
  data.append('rfq_num', Number(val.rfq_num))
  data.append('site_code', sitecode)
  data.append('rfq_type', val.rfq_type == 'Budgeted' ? 1 : 2)
  data.append('requestor', JSON.stringify(val.requestor))
  data.append('pic_name', val.requestor_pic)
  data.append('pic_email', val.requestor_email)

  val.approver.forEach((item: any, idx: number) => {
    data.append(`list_rfq_approver[${idx}].approver_level`, idx + 1)
    data.append(`list_rfq_approver[${idx}].approver`, JSON.stringify(item.data))
    data.append(`list_rfq_approver[${idx}].rfq_approver_status`, item.status === 'Need Approval' ? 1 : 2)
    data.append(`list_rfq_approver[${idx}].email_cc`, '')
  })
  val.attachment.forEach((item: any, idx: number) => {
    data.append(`rfq_attachment`, item[0])
  })

  return await utils.HttpClient.post('/api/rfq/CreateRFQApproval', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const updateRfqApproval = async (val: any, sitecode: string) => {
  let data: any = new FormData()
  data.append('rfq_num', Number(val.rfq_num))
  data.append('site_code', sitecode)
  data.append('requestor', JSON.stringify(val.requestor))

  if (val.arrayId && val.arrayId.length) {
    val.arrayId.forEach((id: number, idx: number) => {
      data.append(`file_attachment[${idx}].id`, id)
    })
  }
  if (val.attachment && val.attachment.length) {
    val.attachment.forEach((item: any, idx: number) => {
      if (item[0]) {
        data.append(`file_attachment[${val.arrayId && val.arrayId.length ? val.arrayId.length + idx : idx}].id`, 0)
        data.append(
          `file_attachment[${val.arrayId && val.arrayId.length ? val.arrayId.length + idx : idx}].rfq_attachment`,
          item[0]
        )
      }
    })
  }

  return await utils.HttpClient.post('/api/rfq/UpdateAttachmentRFQApproval', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const rfqListApprover = async () => {
  return await utils.HttpClient.get('/api/user/getlistrfqapprover')
}

export const rfqListPic = async (params: any) => {
  return await utils.HttpClient.get('/api/rfq/GetListRFQRequestorPIC', { params })
}

export const rfqPrHeadList = async (site_code: any, params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/rfq/${site_code}`, { params })
}

export const rfqGetList = async (site_code: any, req_num: any, params: any) => {
  return await utils.HttpClient.get(`/api/rfq/${site_code}/${req_num}`, { params })
}

export const rfqItemList = async (site_code: any, params: any) => {
  return await utils.HttpClient.get(`/api/rfq/list/${site_code}`, { params })
}

export const rfqGetLinesList = async (reqId: any, startLine: any, endLine: any, params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/details/${reqId}/${startLine}/${endLine}`, { params })
}

export const vendorPricingGetList = async (site_code: any, rfq_num: any, rfq_line: any, params: any) => {
  return await utils.HttpClient.get(`/api/rfq/vendor/${site_code}/${rfq_num}/${rfq_line}`, { params })
}

export const findBestVendor = async (site_code: any, rfq_num: any, rfq_line: any) => {
  return await utils.HttpClient.get(`/api/rfq/vendor/findbest/${site_code}/${rfq_num}/${rfq_line}`)
}

export const prItemGetListLines = async (requisitionId: any, params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/details/${requisitionId}`, { params })
}

export const poReportGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/purchaseorders`, { params })
}

export const mdVendorGetList = async (params: any, siteCode: any) => {
  return await utils.HttpClient.get(`/api/masterdata/vendors/${siteCode}`, { params })
}

export const mdWarehouseGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/MasterData/warehouses`, { params })
}

export const vendorPriceGetList = async (params: any, paramurl: any) => {
  return await utils.HttpClient.get(`/api/rfq/vendor/${paramurl.site_code}/${paramurl.rfq_num}/${paramurl.rfq_line}`, {
    params
  })
}

export const addVendor = async (params: any) => {
  return await utils.HttpClient.post('/api/rfq/vendor/add', params)
}

export const updateVendor = async (params: any) => {
  return await utils.HttpClient.post('/api/rfq/vendor/update', params)
}

export const deleteVendor = async (params: any) => {
  return await utils.HttpClient.post('/api/rfq/vendor/delete', params)
}

export const linesGetList = async (params: any, paramUrl: any) => {
  return await utils.HttpClient.get(`/api/rfq/${paramUrl.site_code}/${paramUrl.rfq_num}`, { params })
}

export const prItemGetListHead = async (params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/header/status`, { params })
}

export const rfqUpdateReason = async (params: any) => {
  return await utils.HttpClient.post('/api/rfq/header/update', params)
}

export const rfqGetDetailRfqApproval = async (site_code: any, rfq_num: any, params: { query_search: string }) => {
  return await utils.HttpClient.get(`/api/rfq/detail/approval/${site_code}/${rfq_num}`, { params })
}

export const getHeadRfqApproval = async (user_id: any, user_role: any, params: any) => {
  return await utils.HttpClient.get(`/api/rfq/list/approval/${user_id}/${user_role}`, { params })
}

export const aprroveRfqApproval = async (params: any) => {
  return await utils.HttpClient.post('/api/rfq/RFQApprovalAction', params)
}

export const rfqGetHeadApproval = async (params: headRfqAprroval) => {
  return await utils.HttpClient.get('/api/rfq/GetListRFQApprovalPaged', { params })
}

export const rfqGetHeadReportApproval = async (params: headRfqAprroval) => {
  return await utils.HttpClient.get('/api/rfq/GetListRFQApprovalReportPaged', { params })
}

export const rfqGetApprovalDirect = async (params: any) => {
  const payload = {
    rfq_num: params.rfq_num,
    site_code: params.site_code,
    user_id: params.user_id,
    approver_id: params.approver_id
  }
  return await utils.HttpClient.post('/api/rfq/GetRFQApprovalDirect', payload)
}

export const uploadBulkRfq = async (val: any, sitecode: string) => {
  let data: any = new FormData()
  data.append('rfq_num', Number(val.rfq_num))
  data.append('site_code', sitecode)
  data.append('requestor', JSON.stringify(val.requestor))
  val.attachment.forEach((item: any, idx: number) => {
    data.append(`file`, item[0])
  })
  return await utils.HttpClient.post(`/api/rfq/UploadTemplateRFQ`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const deleteRfqLine = async (params: deleteLine) => {
  return await utils.HttpClient.post('/api/rfq/line/delete', params)
}

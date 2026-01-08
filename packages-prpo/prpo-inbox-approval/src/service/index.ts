import * as utils from '@prpo/utils'
import { FormSubmitPRPurchase, FormUpdatePrHeadLine } from 'src/types'

export const approvalGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/approval/outstanding/headers`, { params })
}

export const approvalOutstandingLineGetList = async (requisitionId: string, params: any) => {
  return await utils.HttpClient.get(`/api/approval/outstanding/lines/${requisitionId}`, { params })
}
export const updateVendorDetailGetList = async (requisitionId: string, params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/details/${requisitionId}`, { params })
}

export const updateVendorGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/header/status`, { params })
}

export const actionApproval = async (params: any) => {
  return await utils.HttpClient.put(`/api/requisitions/approval/P`, params)
}

export const actionApprovalUser = async (params: any) => {
  return await utils.HttpClient.put(`/api/requisitions/approval/N`, params)
}

export const uomGetList = async (site_code: string) => {
  return await utils.HttpClient.get(`/api/masterdata/uoms/${site_code}`)
}

export const uomNewGetList = async (site_code: string, whse_code: string, params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/itemsuoms/${site_code}/?whse_code=${whse_code}`, { params })
}

export const uomConversionsGetList = async (siteCode?: string, itemCode?: string) => {
  return await utils.HttpClient.get(`/api/masterdata/uomconversions/${siteCode}/?item_code=${itemCode}`)
}

export const getPriceRequisition = async (valueQty?: any, valuePrice?: any, valueDiscount?: any) => {
  return await utils.HttpClient.get(`/api/requisitions/details/pricing/${valueQty}/${valuePrice}/${valueDiscount}`)
}

export const mdItemGetList = async (params: any, paramUrl: any) => {
  return await utils.HttpClient.get(
    `/api/masterdata/itemsuoms/${paramUrl.site_code}/?whse_code=${paramUrl.whse_code}`,
    {
      params
    }
  )
}
// export const mdItemGetList = async (params: any, paramUrl: any) => {
//   return await utils.HttpClient.get(`/api/masterdata/items/${paramUrl.site_code}/?whse_code=${paramUrl.whse_code}`, {
//     params
//   })
// }

export const mdVendorGetList = async (params: any, site_code: any, itemcode?: string) => {
  return await utils.HttpClient.get(`/api/masterdata/vendors/${site_code}/${itemcode}`, { params })
}

export const updateVendor = async (params: FormUpdatePrHeadLine) => {
  const payload = [params]
  return await utils.HttpClient.put('/api/requisitions/details/update', payload)
}

export const submitPR = async (params: FormSubmitPRPurchase) => {
  return await utils.HttpClient.put('/api/requisitions/submit/P', params)
}

export const recalculatePR = async (params: any) => {
  return await utils.HttpClient.post('/api/requisitions/details/recalculateprice', params)
}
export const disapprovePR = async (params: FormSubmitPRPurchase) => {
  return await utils.HttpClient.put('/api/requisitions/lines/disapproved', params)
}

export const requisitionSourceItemGetList = async () => {
  return await utils.HttpClient.get('/api/masterdata/requisitionsource')
}

export const addPrHeadLines = async (params: any) => {
  const payload = [
    {
      req_num: Number(params.requisition),
      req_line: Number(params.line),
      item_code: params.item,
      item_desc: params.item_desc,
      whse_code: params.whse_code,
      qty: Number(params.ordered),
      uom: params.order_type,
      vendor_code: params.vendor_code,
      vendor_price: Number(params.original_price_general),
      vendor_curr: 'IDR',
      discount: Number(params.discount),
      subtotal_price: Number(params.original_price_general),
      // req_status: 1,
      // status: true,
      created_by: params.created_by
    }
  ]
  return await utils.HttpClient.post('/api/requisitions/details/create', payload)
}

export const uploadDetailAttachment = async (params: any) => {
  let data: any = new FormData()
  data.append('user', JSON.stringify(params.requestor))
  data.append('detail_id', Number(params.id))
  params.attachment.forEach((item: any) => {
    data.append(`file_attachment`, item[0])
  })
  return await utils.HttpClient.post('/api/requisitions/UploadDetailAttachment', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

export const getListDetailAttachment = async (params: any) => {
  return await utils.HttpClient.get(`/api/requisitions/GetListDetailAttachment?ms_item_id=${params.id}`)
}

export const updateDetailAttachment = async (params: any) => {
  let data: any = new FormData()
  data.append('user', JSON.stringify(params.requestor))
  data.append('detail_id', Number(params.id))
  console.log(params.arrayId)
  if (params.arrayId.length) {
    params.arrayId.forEach((id: number, idx: number) => {
      data.append(`data_attachment[${idx}].id`, id)
      data.append(`data_attachment[${idx}].status`, false)
    })
  }
  if (params.attachment.length) {
    params.attachment.forEach((item: any, idx: number) => {
      if (item[0]) {
        data.append(`data_attachment[${params.arrayId.length ? params.arrayId.length + idx : idx}].id`, 0)
        data.append(`data_attachment[${params.arrayId.length ? params.arrayId.length + idx : idx}].status`, true)
        data.append(
          `data_attachment[${params.arrayId.length ? params.arrayId.length + idx : idx}].file_attachment`,
          item[0]
        )
      }
    })
  }
  return await utils.HttpClient.post('/api/requisitions/UpdateDetailAttachment', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}

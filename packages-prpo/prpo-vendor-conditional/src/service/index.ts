import * as utils from '@prpo/utils'
import {
  FormAddMultipleQuantity,
  FormEditMultipleQuantity,
  IFormAddMoqMinOrder,
  IFormItemGuarantee,
  IFormItemGuaranteeDelete,
  IFormUpdateMoqMinOrder,
  PayloadDeleteMoqMinOrder,
  PayloadDeleteMultiply
} from 'src/types'

//Vendor Rank
export const updateVendorRank = async (params: any) => {
  return await utils.HttpClient.post('/api/VendorRank/update', params)
}
export const deleteVendorRank = async (params: any) => {
  return await utils.HttpClient.post('/api/VendorRank/delete', params)
}

export const focGetListTable = async (params: any) => {
  return await utils.HttpClient.get(`/api/vendorconditional/getfoc`, { params })
}

export const createFoc = async (params: any) => {
  return await utils.HttpClient.post('/api/vendorconditional/createfoc', params)
}

export const updateFoc = async (params: any) => {
  return await utils.HttpClient.post('/api/vendorconditional/updatefoc', params)
}

export const deleteFoc = async (params: any) => {
  return await utils.HttpClient.post('/api/vendorconditional/deletefoc', params)
}

export const masterVendor = async (site_code: string, params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/vendors/${site_code}`, { params })
}

export const masterItem = async (site_code: string, whse_code: string, params: any) => {
  return await utils.HttpClient.get(`api/masterdata/itemsuoms/${site_code}/?whse_code=${whse_code}`, { params })
}

export const masterItemByVendor = async (site_code: string, vendor_code: string, params: any) => {
  return await utils.HttpClient.get(`api/masterdata/itemsuoms/vendorcontract/${site_code}/${vendor_code}`, { params })
}

export const getListMoqItemQty = async (params: any) => {
  return await utils.HttpClient.get(`/api/MoqItemQuantity/getIndex`, { params })
}

export const createMoqItemQty = async (params: any) => {
  return await utils.HttpClient.post('/api/MoqItemQuantity/create', params)
}

export const updateMoqItemQty = async (params: any) => {
  return await utils.HttpClient.post('/api/MoqItemQuantity/update', params)
}

export const deleteMoqItemQty = async (params: any) => {
  return await utils.HttpClient.post('/api/MoqItemQuantity/delete', params)
}

// MULTIPLY QUANTITY
export const multiplyGetListTable = async (params: any) => {
  return await utils.HttpClient.get(`/api/multiplyquantity/getindex`, { params })
}

export const multiplyActionCreate = async (params: FormAddMultipleQuantity) => {
  return await utils.HttpClient.post(`/api/multiplyquantity/create`, params)
}

export const multiplyActionUpdate = async (params: FormEditMultipleQuantity) => {
  return await utils.HttpClient.post(`/api/multiplyquantity/update`, params)
}

export const multiplyActionDelete = async (params: PayloadDeleteMultiply) => {
  return await utils.HttpClient.post(`/api/multiplyquantity/delete`, params)
}

// MOQ MIN ORDER
export const moqMinOrderGetListTable = async (params: any) => {
  return await utils.HttpClient.get(`/api/moqminimalorder/getindex`, { params })
}

export const moqMinOrderActionAdd = async (params: IFormAddMoqMinOrder) => {
  return await utils.HttpClient.post(`/api/moqminimalorder/create`, params)
}

export const moqMinOrderActionUpdate = async (params: IFormUpdateMoqMinOrder) => {
  return await utils.HttpClient.post(`/api/moqminimalorder/update`, params)
}

export const moqMinOrderActionDelete = async (params: PayloadDeleteMoqMinOrder) => {
  return await utils.HttpClient.post(`/api/moqminimalorder/delete`, params)
}

export const mdVendorRankGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/VendorRank/getindex`, {
    params
  })
}

//ITEM GUARANTEE
export const getListItemGuarantee = async (params: any) => {
  return await utils.HttpClient.get(`/api/ItemGuarantee/getindex`, { params })
}

export const itemGuaranteeActionAdd = async (params: IFormItemGuarantee) => {
  return await utils.HttpClient.post(`/api/ItemGuarantee/create`, params)
}

export const itemGuaranteeActionUpdate = async (params: IFormItemGuarantee) => {
  return await utils.HttpClient.post(`/api/ItemGuarantee/update`, params)
}

export const itemGuaranteeActionDelete = async (params: IFormItemGuaranteeDelete) => {
  return await utils.HttpClient.post(`/api/ItemGuarantee/delete`, params)
}

export const itemGuaranteeGetItem = async (params: any) => {
  return await utils.HttpClient.get(`/api/autoapproval/getItemVendorRank`, { params })
}

export const listVendorRank = async (params: any) => {
  return await utils.HttpClient.get(`/api/autoapproval/GetVendorRank`, { params })
}

export const listWarehouse = async (params: any) => {
  return await utils.HttpClient.get(`/api/masterdata/masterconfigautoapproval`, { params })
}

import * as utils from '@esbfinance/utils'
import { IFormValuesHeader } from '../types'

export const saveAttachment = async (params: any) => {
  try {
    let data = new FormData()
    data.append('user.username', params.username)
    data.append('user.userfullname', params.userfullname)
    data.append('user.useremail', params.useremail)
    data.append('user.dept_code', params.dept_code)
    data.append('user.role_id', params.role_id)
    data.append('status', params.status)
    data.append('header_id', params.header_id)
    data.append('file_group', params.file_group)
    let number = 0
    params.detail_id.forEach((item: any, idx: number) => {
      const temp = params.file[idx]
      temp.forEach((value: any) => {
        data.append(`file[${number}].detail_id`, item)
        data.append(`file[${number}].attach`, value[0])
        number++
      })
    })
    return await utils.HttpClient.post('/api/disbursement_attachment/Save', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>attachmentAdd', error)
  }
}
export const uploadBulk = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file[0])
    return await utils.HttpClient.post('/api/disbursement_detail/Upload', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>attachmentAdd', error)
  }
}
export const getDisbursementHeader = async (params: any) => {
  return await utils.HttpClient.get(`/api/disbursement_header/GetData`, { params })
}
export const getReceivedDisbursement = async (params: any) => {
  return await utils.HttpClient.get('/api/disbursement_header/GetDataReceived', { params })
}
export const getHistoryDisbursement = async (params: any) => {
  return await utils.HttpClient.get('/api/disbursement_history/get', { params })
}
export const addHeader = async (params: IFormValuesHeader) => {
  return await utils.HttpClient.post('/api/disbursement_header/Create', params)
}
export const updateHeader = async (params: IFormValuesHeader) => {
  return await utils.HttpClient.post('/api/disbursement_header/Update', params)
}
export const deleteHeader = async (params: any) => {
  return await utils.HttpClient.post(`/api/disbursement_header/Delete?id=${params.id}`)
}

export const deleteAttachment = async (params: any) => {
  return await utils.HttpClient.post(`api/disbursement_attachment/delete`, params)
}
export const saveDetail = async (params: any) => {
  return await utils.HttpClient.post(`/api/disbursement_detail/Save`, params)
}
export const updateGenerate = async (params: any) => {
  return await utils.HttpClient.post(`/api/disbursement_header/UpdateGenerate`, params)
}
export const updateNotes = async (params: any) => {
  return await utils.HttpClient.post(`/api/disbursement_header/UpdateNote`, params)
}
export const getAllDataById = async (params: { id: number }) => {
  return await utils.HttpClient.get(`/api/disbursement_header/GetDataById`, { params })
}
export const getJenisPengeluaran = async () => {
  return await utils.HttpClient.get('/api/disbursement_detail/getdatajenis')
}
export const getMasterBranch = async () => {
  return await utils.HttpClient.get('/api/Branch/GetBranch')
}
export const getMasterDisbursementType = async () => {
  return await utils.HttpClient.get('/api/DisbursementType/GetMasterDisbursementType')
}
export const getMasterStatus = async () => {
  return await utils.HttpClient.get('/api/MasterStatus/GetMasterStatus')
}

export const getMasterPaymentMethod = async () => {
  return await utils.HttpClient.get('/api/PaymentMethod/GetPaymentMethod')
}

export const getMasterCoa = async () => {
  return await utils.HttpClient.get('/api/Coa/GetCoa')
}

export const getMasterCostCenter = async () => {
  return await utils.HttpClient.get('/api/CostCenter/GetMasterCostCenter')
}

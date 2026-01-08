import * as utils from '@backoffice/utils'
import { IPayloadCreateQuestionnaire, IRequestListQuestionnaire, IRequestListWarehouse } from 'src/types'

export const getListWarehouse = async (params: IRequestListWarehouse) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse', { params })
}

export const getListDepartment = async () => {
  return await utils.HttpClient.get('/api/outlet/v1/gripforce/department/list/partial')
}

export const addQuestionnaire = async (payload: IPayloadCreateQuestionnaire) => {
  return await utils.HttpClient.post('/api/outlet/v1/gripforce/questionnaire', payload)
}

export const getListQuestionnaire = async (params: IRequestListQuestionnaire) => {
  return await utils.HttpClient.get('/api/outlet/v1/gripforce/questionnaire', { params })
}

export const getDetailQuestionnaire = async (id: string) => {
  return await utils.HttpClient.get(`/api/outlet/v1/gripforce/questionnaire/${id}`)
}

export const editQuestionnaire = async (payload: IPayloadCreateQuestionnaire, id: string) => {
  return await utils.HttpClient.put(`/api/outlet/v1/gripforce/questionnaire/${id}`, payload)
}

export const deleteQuestionnaire = async (id: string) => {
  return await utils.HttpClient.delete(`/api/outlet/v1/gripforce/questionnaire/${id}`)
}

export const duplicateQuestionnaire = async (id: string) => {
  return await utils.HttpClient.post(`/api/outlet/v1/gripforce/questionnaire/${id}/duplicate`)
}

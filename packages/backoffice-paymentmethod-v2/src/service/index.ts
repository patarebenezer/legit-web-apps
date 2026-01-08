import * as utils from '@backoffice/utils'
import { IParamsAddPaymentMethod, IParamsGet, IParamsGetOutletBySalesMode } from 'src/types'

export const onGetListPaymentMethod = async (params: IParamsGet) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/paymentMethod/inquireListPaymentMethod`, params)
}

export const onAddPaymentMethod = async (params: IParamsAddPaymentMethod) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/paymentMethod`, params)
}

export const onGetDetailPaymentMethod = async (params: { id: string }) => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/paymentMethod/${params.id}`)
}

export const onUpdatePaymentMethod = async (params: IParamsAddPaymentMethod, id: string) => {
  return await utils.HttpClient.put(`/api/outlet/v2/core/backoffice/paymentMethod/${id}`, params)
}

export const onDeletePaymentMethod = async (params: { id: string }) => {
  return await utils.HttpClient.delete(`/api/outlet/v2/core/backoffice/paymentMethod/${params.id}`)
}

export const onGetListSalesMode = async (params: IParamsGet) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/salesMode/inquireListSalesMode`, params)
}

export const onGetListAllOutlet = async (params: IParamsGet) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/outlet/inquireListOutlet`, params)
}

export const onGetOutletBySalesMode = async (params: IParamsGetOutletBySalesMode) => {
  return await utils.HttpClient.post(`/api/outlet/v2/core/backoffice/outlet/getListOutletBySalesMode`, params)
}

export const onGetPaymentMethodExternalCode = async () => {
  return await utils.HttpClient.get(`api/outlet/v2/core/backoffice/enum/inquirePaymentMethodExternalCode`)
}

export const onGetOutletByPaymentMethod = async (params: {
  pageSize: number
  pageIndex: number
  paymentMethodId: number
}) => {
  return await utils.HttpClient.post(
    `/api/outlet/v2/core/backoffice/outlet/getListOutletByPaymentMethod/${params.paymentMethodId}`,
    {
      pageSize: params.pageSize,
      pageIndex: params.pageIndex
    }
  )
}

export const onGetPaymentMethodType = async () => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/enum/inquirePaymentMethodType`)
}

export const onGetListAccount = async () => {
  return await utils.HttpClient.get(`/api/outlet/v2/core/backoffice/enum/inquireAccountList`)
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/assets', data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  } catch (error) {}
}

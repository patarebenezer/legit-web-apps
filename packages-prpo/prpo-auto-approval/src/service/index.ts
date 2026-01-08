import * as utils from '@prpo/utils'

export const tablePoGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/purchaseorders/vendor/confirmation/${params.po_num}`)
}

export const actionConfirmUpdate = async (params: any) => {
  return await utils.HttpClient.put('/api/purchaseorders/vendor/confirmation/update', params)
}

export const actionConfirmReject = async (params: any) => {
  return await utils.HttpClient.post(`/api/purchaseorders/vendor/confirmation/reject/${params.poFromUrl}`, {
    po_num: params.poFromUrl
  })
}

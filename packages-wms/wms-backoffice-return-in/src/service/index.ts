/* Third Party Imports */
import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

/* Type Imports */
import type {
  IPropsListReturnIn,
  IPropsAddReturnIn,
  TParamsSaveTemp,
  TParamsGetListTempSubmittedInventory
} from 'src/types'

export const returnInOnRequestGetList = async (params: IPropsListReturnIn) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-return', {
    params: {
      limit: params.limit,
      orderBy: params.orderBy,
      pageIndex: params.pageIndex,
      sortBy: params.sortBy,
      ...(params.transferReturnCode ? { transferReturnCode: params.transferReturnCode } : {}),
      ...(params.sourceCode ? { sourceCode: params.sourceCode } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.destinationMasterWarehouseName
        ? { destinationMasterWarehouseName: params.destinationMasterWarehouseName }
        : {}),
      ...(params.notes ? { notes: params.notes } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const returnInOnRequestAdd = async (params: IPropsAddReturnIn) => {
  const { sites, ...rest } = params

  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/transfer-return', rest, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const returnInOnRequestGetDetail = async (transferReturnId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-return/detail/${transferReturnId}`
  )
}

export const returnInOnRequestGetProductList = async (transferReturnId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-return/product-list/${transferReturnId}`
  )
}

export const returnInOnRequestGetDetailInventory = async (transferReturnInventoryId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-return/transfer-return-inventory-detail/${transferReturnInventoryId}`
  )
}

export const returnInOnRequestSaveTemp = async (params: TParamsSaveTemp) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/transfer-return/temp`, params)
}

export const returnInOnRequestGetListTempSubmittedInventory = async (params: TParamsGetListTempSubmittedInventory) => {
  const { transferInInventoryId, transferReturnId } = params

  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-return/product-list-temp/${transferInInventoryId}/${transferReturnId}`
  )
}

export const returnInOnRequestGetListExpiredDate = async (transferInInventoryId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-return/product-list-dropdown/${transferInInventoryId}`
  )
}

export const returnInOnRequestGetDetailInventoryPrint = async (transferReturnInventoryId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-return/generate-qr/transfer-return-inventory/${transferReturnInventoryId}`
  )
}

export const returnInOnRequestGetDetailInventoryPrintTemp = async (transferReturnInventoryTempId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-return/generate-qr/transfer-return-inventory-temp/${transferReturnInventoryTempId}`
  )
}

export const returnInOnRequestGetImageUrl = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/storage/wms/${id}/presignedUrl`)
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/wms', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

/* Third Party Imports */
import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

/* Type Imports */
import type {
  IPropsListTransferIn,
  TParamsScanDoNumber,
  TParamsGetProductList,
  TPropsAddTransferIn,
  TParamsTransferInSaveTemp,
  TApiSaveTempResponse
} from 'src/types'

export const transferInOnRequestGetList = async (params: IPropsListTransferIn) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-in', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.destinationMasterWarehouseName
        ? { destinationMasterWarehouseName: params.destinationMasterWarehouseName }
        : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.transferOutCode ? { transferOutCode: params.transferOutCode } : {}),
      ...(params.transferInCode ? { transferInCode: params.transferInCode } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {}),
      ...(params.limit ? { limit: params.limit } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.pageIndex ? { pageIndex: params.pageIndex } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.search ? { search: params.search } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const transferInOnRequestSaveTemp = async (params: TParamsTransferInSaveTemp) => {
  const { sites, ...rest } = params

  return await utils.HttpClient.post<TApiSaveTempResponse>(
    '/api/supply-chain/v1/backoffice/inventory/transfer-in/temp',
    rest,
    {
      params: {
        ...(sites ? { sites } : {})
      }
    }
  )
}

export const transferInOnRequestAdd = async (params: TPropsAddTransferIn) => {
  const { sites, ...rest } = params

  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/transfer-in', rest, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const transferInOnRequestGetDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/transfer-in/detail/${id}`)
}

export const transferInOnRequestGetDetailInventory = async (id: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-in/transfer-in-inventory-detail/${id}`
  )
}

export const transferInOnRequestGetListSubmittedTempData = async (transferOutInventoryId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-in/transfer-in-inventory-temp-detail/${transferOutInventoryId}`
  )
}

export const transferInOnRequestGetDetailInventoryPrint = async (id: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-in/generate-qr/transfer-in-inventory/${id}`
  )
}

export const transferInOnRequestGetDetailTempInventoryPrint = async (id: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-in/generate-qr/transfer-in-inventory-temp/${id}`
  )
}

export const transferInOnRequestGetImageUrl = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/storage/wms/${id}/presignedUrl`)
}

export const transferInOnRequestGetProductList = async (params: TParamsGetProductList) => {
  const { transferOutId, sites } = params

  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-in/product-list/${transferOutId}`,
    {
      params: {
        ...(sites ? { sites } : {})
      }
    }
  )
}

export const transferInOnRequestGetListReason = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-module/code/TRANSFER_IN/reasons')
}

export const transferInOnRequestScanDoNumber = async (params: TParamsScanDoNumber) => {
  const { dONumber, sites } = params

  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/transfer-in/scan/${dONumber}`, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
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

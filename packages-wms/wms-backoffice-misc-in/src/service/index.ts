import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'
import type {
  IPropsAddMiscIn,
  IPropsListMiscIn,
  IPropsParamsProductList,
  IPropsParamsUom,
  IPropsProcessMiscIn,
  TParamsGetListWarehouse
} from 'src/types'

export const miscInOnRequestGetList = async (params: IPropsListMiscIn) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/misc-in', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.mistInNumber ? { mistInNumber: params.mistInNumber } : {}),
      ...(params.masterWarehouseName ? { masterWarehouseName: params.masterWarehouseName } : {}),
      ...(params.createdDateStart ? { createdDateStart: dayjs(params.createdDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.createdDateEnd ? { createdDateEnd: dayjs(params.createdDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.itemCode ? { itemCode: params.itemCode } : {}),
      ...(params.itemName ? { itemName: params.itemName } : {}),
      ...(params.expiredDateStart ? { expiredDateStart: dayjs(params.expiredDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.expiredDateEnd ? { expiredDateEnd: dayjs(params.expiredDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.uOM ? { uOM: params.uOM } : {}),
      ...(params.qty ? { qty: params.qty } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const miscInOnRequestDetail = async (miscInId: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/misc-in/detail/${miscInId}`)
}

export const miscInOnRequestDetailPrint = async (miscInId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/misc-in/print-basket-misc-in/${miscInId}`
  )
}

export const getProductList = async (params: IPropsParamsProductList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      isMenu: false,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {}),
      ...(params.firstMasterWarehouse ? { firstMasterWarehouse: params.firstMasterWarehouse } : {})
    }
  })
}

export const getItemForUom = async (params: IPropsParamsUom, id: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      isTransferUOM: true,
      ...(params.uOMLevel ? { uOMLevel: params.uOMLevel } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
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

export const miscInOnRequestGetImageUrl = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/storage/wms/${id}/presignedUrl`)
}

export const miscInOnRequestProcessItem = async (params: IPropsProcessMiscIn) => {
  const { productId, masterWarehouseId } = params

  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/misc-in/process/${productId}`, {
    params: {
      ...(masterWarehouseId ? { masterWarehouseId } : {})
    }
  })
}

export const miscInOnRequestAdd = async (params: IPropsAddMiscIn) => {
  const { sites, ...rest } = params

  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/misc-in', rest, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const miscInOnRequestGetListReason = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-module/code/MISC_IN/reasons')
}

export const miscInOnRequestGetListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search } : {})
    }
  })
}

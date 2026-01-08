import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

import type {
  IPropsParamsProductList,
  IPropsParamsUom,
  IPropsAddMiscOut,
  IPropsListMiscOut,
  IPropsProcessMiscOut,
  TParamsGetListWarehouse,
  TParamsGetListStockLocation,
  TParamsGetMiscOutInventory
} from 'src/types'

export const getMiscOutListTable = async (params: IPropsListMiscOut) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/misc-out', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.mistOutNumber ? { mistOutNumber: params.mistOutNumber } : {}),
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

export const miscOutOnRequestGetListStockLocation = async (params: TParamsGetListStockLocation) => {
  const { search, masterWarehouseId } = params

  return await utils.HttpClient.get(
    'api/supply-chain/v1/backoffice/inventory/warehouse-type/get-by-master-warehouse-custom-id',
    {
      params: {
        ...(search ? { search } : {}),
        ...(masterWarehouseId ? { masterWarehouseId } : {})
      }
    }
  )
}

export const getProductList = async (params: IPropsParamsProductList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      isMenu: false,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {}),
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

export const getProcessItem = async (params: IPropsProcessMiscOut) => {
  const { productId, warehouseTypeLocation, masterWarehouseId } = params

  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/misc-out/process/${productId}`, {
    params: {
      ...(warehouseTypeLocation ? { warehouseTypeLocation } : {}),
      ...(masterWarehouseId ? { masterWarehouseId } : {})
    }
  })
}

export const postMiscOutSubmit = async (params: IPropsAddMiscOut) => {
  const { sites, ...rest } = params

  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/misc-out', rest, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const getMiscOutDetail = async (miscOutId: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/misc-out/detail/${miscOutId}`)
}

export const miscOutOnRequestGetListReason = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-module/code/MISC_OUT/reasons')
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

export const getMiscOutImageUrl = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/storage/wms/${id}/presignedUrl`)
}

export const getMiscOutInventory = async (params: TParamsGetMiscOutInventory) => {
  const { basketCode, warehouseId } = params

  return await utils.HttpClient.get(
    `api/supply-chain/v1/backoffice/inventory/product-inventory/get-inventory-warehouse/${basketCode}/${warehouseId}`
  )
}

export const miscOutOnRequestGetListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search } : {})
    }
  })
}

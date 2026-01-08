import * as utils from '@backoffice/utils'

import type {
  IPropParamsItemList,
  IPropsExportFile,
  IPropsListInventoryMovement,
  TParamsGetListWarehouse
} from 'src/types'

export const inventoryMovementOnRequestGetList = async (params: IPropsListInventoryMovement) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-movement', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.createdDateStart ? { createdDateStart: params.createdDateStart } : {}),
      ...(params.createdDateEnd ? { createdDateEnd: params.createdDateEnd } : {}),
      ...(params.itemCode ? { itemCode: params.itemCode } : {}),
      ...(params.brand ? { brand: params.brand } : {}),
      ...(params.warehouseCode ? { warehouseCode: params.warehouseCode } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const inventoryMovementOnRequestGetListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { search, sites } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(search ? { search } : {}),
      ...(sites ? { sites } : {})
    }
  })
}

export const inventoryMovementOnRequestGetListItem = async (params: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const inventoryMovementOnRequestExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-movement/download', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.createdDateStart ? { createdDateStart: params.createdDateStart } : {}),
      ...(params.createdDateEnd ? { createdDateEnd: params.createdDateEnd } : {}),
      ...(params.itemCode ? { itemCode: params.itemCode } : {}),
      ...(params.itemName ? { itemName: params.itemName } : {}),
      ...(params.warehouseCode ? { warehouseCode: params.warehouseCode } : {}),
      ...(params.warehouseName ? { warehouseName: params.warehouseName } : {}),
      ...(params.brand ? { brand: params.brand } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

export const getListBrand = async (search: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/brand', {
    params: {
      limit: 10,
      orderBy: 'brand_name',
      pageIndex: 0,
      sortBy: 'asc',
      ...(search ? { search } : {})
    }
  })
}

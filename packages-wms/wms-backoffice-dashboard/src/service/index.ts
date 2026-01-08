import * as utils from '@backoffice/utils'
import {
  IPropsGetListStockLocation,
  IPropsParamsInventories,
  IPropParamsItemList,
  IPropsExportFile,
  IPropsParamsBrand,
  TParamsGetMasterWarehouse
} from 'src/types'

export const getInventoriesStock = async (params: IPropsParamsInventories) => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/product-inventory/simple-inventory-dashboard',
    {
      params: {
        limit: params.limit,
        pageIndex: params.pageIndex,
        orderBy: params.orderBy,
        sortBy: params.sortBy,
        ...(params.masterWarehouseId ? { masterWarehouseId: params.masterWarehouseId } : {}),
        ...(params.masterProductId ? { masterProductId: params.masterProductId } : {}),
        ...(params.locationId ? { locationId: params.locationId } : {}),
        ...(params.brandCode ? { brandCode: params.brandCode } : {}),
        ...(params.sites ? { sites: params.sites } : {})
      }
    }
  )
}

export const getExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-dashboard/download', {
    params: {
      ...(params.masterWarehouseId ? { masterWarehouseId: params.masterWarehouseId } : {}),
      ...(params.masterProductId ? { masterProductId: params.masterProductId } : {}),
      ...(params.locationId ? { locationId: params.locationId } : {}),
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.brandName ? { brandName: params.brandName } : {})
    },
    responseType: 'blob'
  })
}

export const getMasterWarehouse = async (params: TParamsGetMasterWarehouse) => {
  const { sites } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const getListStockLocation = async (params: IPropsGetListStockLocation) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-type/get-list', {
    params: {
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const getItems = async (params: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const getListWarehouseLocation = async (params: TParamsGetMasterWarehouse) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      isAreaManager: true,
      ...(search ? { search } : {}),
      ...(sites ? { sites } : {})
    }
  })
}

export const getListBrand = async (params: IPropsParamsBrand) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/brand', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'desc',
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.brandName ? { brandName: params.brandName } : {})
    }
  })
}

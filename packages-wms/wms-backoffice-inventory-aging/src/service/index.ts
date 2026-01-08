import * as utils from '@backoffice/utils'

import type {
  IPropParamsItemList,
  IPropsListInventoryAgingReport,
  IPropsExportFile,
  TParamsGetListWarehouse
} from 'src/types'

export const getTableList = async (params: IPropsListInventoryAgingReport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-aging', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.masterWarehouseId ? { masterWarehouseId: params.masterWarehouseId } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const getListWarehouseLocation = async (params: TParamsGetListWarehouse) => {
  const { search, sites } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(search ? { search } : {}),
      ...(sites ? { sites } : {})
    }
  })
}

export const getItems = async (param: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(param.code ? { code: param.code } : {}),
      ...(param.name ? { name: param.name } : {}),
      ...(param.sites ? { sites: param.sites } : {})
    }
  })
}

export const getExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-aging/download', {
    params: {
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.masterWarehouseId ? { masterWarehouseId: params.masterWarehouseId } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

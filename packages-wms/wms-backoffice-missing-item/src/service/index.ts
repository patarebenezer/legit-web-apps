import * as utils from '@backoffice/utils'

import type {
  IPropParamsItemList,
  IPropsListInventoryAgingReport,
  IPropsExportFile,
  TParamsGetListWarehouse
} from 'src/types'

export const getTableList = async (params: IPropsListInventoryAgingReport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/missing-product', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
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

export const getItems = async (params: IPropParamsItemList) => {
  const { search, sites } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-name-or-code', {
    params: {
      ...(search ? { search } : {}),
      ...(sites ? { sites } : {})
    }
  })
}

export const getExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/missing-product/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

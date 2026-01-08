import * as utils from '@backoffice/utils'

import type {
  IPropParamsItemList,
  IPropsExportFile,
  IPropsListInventoryBalance,
  TParamsGetListWarehouse
} from 'src/types'

export const inventoryBalanceOnRequestGetList = async (params: IPropsListInventoryBalance) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-balance', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      code: params.code,
      name: params.name,
      warehouse: params.warehouse,
      date: params.date,
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const inventoryBalanceOnRequestGetListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search } : {})
    }
  })
}

export const inventoryBalanceOnRequestGetListItem = async (param: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(param.code ? { code: param.code } : {}),
      ...(param.name ? { name: param.name } : {}),
      ...(param.sites ? { sites: param.sites } : {})
    }
  })
}

export const inventoryBalanceOnRequestExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-balance/download', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

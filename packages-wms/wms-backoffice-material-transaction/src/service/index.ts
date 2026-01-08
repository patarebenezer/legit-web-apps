import * as utils from '@backoffice/utils'

import type {
  IPropParamsItemList,
  IPropsExportFile,
  IPropsListMaterialTransaction,
  TParamsGetListWarehouse
} from 'src/types'

export const materialTransactionOnRequestGetList = async (params: IPropsListMaterialTransaction) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/material-transaction', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.code ? { code: params.code } : {}),
      ...(params.dateFrom ? { dateFrom: params.dateFrom } : {}),
      ...(params.dateTo ? { dateTo: params.dateTo } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.type ? { type: params.type } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const materialTransactionOnRequestGetListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(search ? { search } : {}),
      ...(sites ? { sites } : {})
    }
  })
}

export const materialTransactionOnRequestGetListItem = async (params: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const materialTransactionOnRequestExportFile = async (params?: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/material-transaction/download', {
    params: {
      ...(params?.code ? { code: params.code } : {}),
      ...(params?.name ? { name: params.name } : {}),
      ...(params?.dateFrom ? { dateFrom: params.dateFrom } : {}),
      ...(params?.dateTo ? { dateTo: params.dateTo } : {}),
      ...(params?.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params?.type ? { type: params.type } : {}),
      ...(params?.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

export const materialTransactionOnRequestGetListRefType = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/material-transaction/types')
}

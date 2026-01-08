import * as utils from '@backoffice/utils'

import type { IPropParamsItemList, IPropsListTransferRecapReport, IPropsExportFile } from 'src/types'

export const getTableList = async (params: IPropsListTransferRecapReport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/transit-recap', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.transactionDateFrom ? { transactionDateFrom: params.transactionDateFrom } : {}),
      ...(params.transactionDateTo ? { transactionDateTo: params.transactionDateTo } : {}),
      ...(params.destination ? { destination: params.destination } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.origin ? { origin: params.origin } : {}),
      ...(params.document ? { document: params.document } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const getListWarehouseLocation = async (param: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-list', {
    params: {
      ...(param ? { search: param } : {})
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
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/transit-recap/download', {
    params: {
      ...(params.transactionDateFrom ? { transactionDateFrom: params.transactionDateFrom } : {}),
      ...(params.transactionDateTo ? { transactionDateTo: params.transactionDateTo } : {}),
      ...(params.destination ? { destination: params.destination } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.origin ? { origin: params.origin } : {}),
      ...(params.document ? { document: params.document } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

export const getListDocuments = async (search: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/transit-recap/documents', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'asc',
      ...(search ? { search } : {})
    }
  })
}

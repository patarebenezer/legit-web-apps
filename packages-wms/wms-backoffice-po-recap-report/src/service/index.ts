import * as utils from '@backoffice/utils'

import type { IPropParamsItemList, IPropsListPORecapReport, IPropsExportFile, TParamsGetListWarehouse } from 'src/types'

export const getTableList = async (params: IPropsListPORecapReport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/po-recap', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.createDateFrom ? { createDateFrom: params.createDateFrom } : {}),
      ...(params.createDateTo ? { createDateTo: params.createDateTo } : {}),
      ...(params.etaDateFrom ? { etaDateFrom: params.etaDateFrom } : {}),
      ...(params.etaDateTo ? { etaDateTo: params.etaDateTo } : {}),
      ...(params.grDateFrom ? { grDateFrom: params.grDateFrom } : {}),
      ...(params.grDateTo ? { grDateTo: params.grDateTo } : {}),
      ...(params.grStatus ? { grStatus: params.grStatus } : {}),
      ...(params.grNumber ? { grNumber: params.grNumber } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.poNumber ? { poNumber: params.poNumber } : {}),
      ...(params.poStatus ? { poStatus: params.poStatus } : {}),
      ...(params.prStatus ? { prStatus: params.prStatus } : {}),
      ...(params.prNumber ? { prNumber: params.prNumber } : {}),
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
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/po-recap/download', {
    params: {
      ...(params.createDateFrom ? { createDateFrom: params.createDateFrom } : {}),
      ...(params.createDateTo ? { createDateTo: params.createDateTo } : {}),
      ...(params.etaDateFrom ? { etaDateFrom: params.etaDateFrom } : {}),
      ...(params.etaDateTo ? { etaDateTo: params.etaDateTo } : {}),
      ...(params.grStatus ? { grStatus: params.grStatus } : {}),
      ...(params.grNumber ? { grNumber: params.grNumber } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.poNumber ? { poNumber: params.poNumber } : {}),
      ...(params.poStatus ? { poStatus: params.poStatus } : {}),
      ...(params.prStatus ? { prStatus: params.prStatus } : {}),
      ...(params.prNumber ? { prNumber: params.prNumber } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.grDateFrom ? { grDateFrom: params.grDateFrom } : {}),
      ...(params.grDateTo ? { grDateTo: params.grDateTo } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

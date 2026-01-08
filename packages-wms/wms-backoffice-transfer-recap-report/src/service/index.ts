import * as utils from '@backoffice/utils'

import type { IPropParamsItemList, IPropsListTransferRecapReport, IPropsExportFile } from 'src/types'

export const getTableList = async (params: IPropsListTransferRecapReport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/transfer-recap', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.createDateFrom ? { createDateFrom: params.createDateFrom } : {}),
      ...(params.createDateTo ? { createDateTo: params.createDateTo } : {}),
      ...(params.deliveryFrom ? { deliveryFrom: params.deliveryFrom } : {}),
      ...(params.deliveryTo ? { deliveryTo: params.deliveryTo } : {}),
      ...(params.destination ? { destination: params.destination } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.transferOutCode ? { transferOutCode: params.transferOutCode } : {}),
      ...(params.transferOutStatus ? { transferOutStatus: params.transferOutStatus } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {}),
      ...(params.origin ? { origin: params.origin } : {})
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
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/transfer-recap/download', {
    params: {
      ...(params.createDateFrom ? { createDateFrom: params.createDateFrom } : {}),
      ...(params.createDateTo ? { createDateTo: params.createDateTo } : {}),
      ...(params.deliveryFrom ? { deliveryFrom: params.deliveryFrom } : {}),
      ...(params.deliveryTo ? { deliveryTo: params.deliveryTo } : {}),
      ...(params.destination ? { destination: params.destination } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.transferOutCode ? { transferOutCode: params.transferOutCode } : {}),
      ...(params.transferOutStatus ? { transferOutStatus: params.transferOutStatus } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {}),
      ...(params.origin ? { origin: params.origin } : {})
    },
    responseType: 'blob'
  })
}

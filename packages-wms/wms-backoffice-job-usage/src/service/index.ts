import * as utils from '@backoffice/utils'

import type { IPropParamsItemList, IPropsExportFile, IPropsListJobUsage, TParamsGetListWarehouse } from 'src/types'

export const jobUsageOnRequestGetList = async (params: IPropsListJobUsage) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/job-usage', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.createdDateStart ? { createdDateStart: params.createdDateStart } : {}),
      ...(params.createdDateEnd ? { createdDateEnd: params.createdDateEnd } : {}),
      ...(params.finishDateStart ? { finishDateStart: params.finishDateStart } : {}),
      ...(params.finishDateEnd ? { finishDateEnd: params.finishDateEnd } : {}),
      ...(params.itemCode ? { itemCode: params.itemCode } : {}),
      ...(params.joNumber ? { joNumber: params.joNumber } : {}),
      ...(params.joStatus ? { joStatus: params.joStatus } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const jobUsageOnRequestGetListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { search, sites } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(search ? { search } : {}),
      ...(sites ? { sites } : {})
    }
  })
}

export const jobUsageOnRequestGetListItem = async (params: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const jobUsageOnRequestExportFile = async (params?: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/job-usage/download', {
    params: {
      limit: params?.limit,
      pageIndex: params?.pageIndex,
      orderBy: params?.orderBy,
      sortBy: params?.sortBy,
      ...(params?.createdDateStart ? { createdDateStart: params.createdDateStart } : {}),
      ...(params?.createdDateEnd ? { createdDateEnd: params.createdDateEnd } : {}),
      ...(params?.finishDateStart ? { finishDateStart: params.finishDateStart } : {}),
      ...(params?.finishDateEnd ? { finishDateEnd: params.finishDateEnd } : {}),
      ...(params?.itemCode ? { itemCode: params.itemCode } : {}),
      ...(params?.itemName ? { itemName: params.itemName } : {}),
      ...(params?.joNumber ? { joNumber: params.joNumber } : {}),
      ...(params?.joStatus ? { joStatus: params.joStatus } : {}),
      ...(params?.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params?.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

import * as utils from '@backoffice/utils'

import type {
  IPropParamsItemList,
  IPropsListSalesOrderReport,
  IPropsExportFile,
  IPropsListCustomer,
  TParamsGetListWarehouse
} from 'src/types'

export const getTableList = async (params: IPropsListSalesOrderReport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/sales-order-report', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.createdDateEnd ? { createdDateEnd: params.createdDateEnd } : {}),
      ...(params.createdDateStart ? { createdDateStart: params.createdDateStart } : {}),
      ...(params.etaDateEnd ? { etaDateEnd: params.etaDateEnd } : {}),
      ...(params.etaDateStart ? { etaDateStart: params.etaDateStart } : {}),
      ...(params.shippingDateEnd ? { shippingDateEnd: params.shippingDateEnd } : {}),
      ...(params.shippingDateStart ? { shippingDateStart: params.shippingDateStart } : {}),
      ...(params.customer ? { customer: params.customer } : {}),
      ...(params.itemCode ? { itemCode: params.itemCode } : {}),
      ...(params.itemName ? { itemName: params.itemName } : {}),
      ...(params.soNumber ? { soNumber: params.soNumber } : {}),
      ...(params.soStatus ? { soStatus: params.soStatus } : {}),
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
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/sales-order-report/download', {
    params: {
      ...(params.createdDateEnd ? { createdDateEnd: params.createdDateEnd } : {}),
      ...(params.createdDateStart ? { createdDateStart: params.createdDateStart } : {}),
      ...(params.etaDateEnd ? { etaDateEnd: params.etaDateEnd } : {}),
      ...(params.etaDateStart ? { etaDateStart: params.etaDateStart } : {}),
      ...(params.shippingDateEnd ? { shippingDateEnd: params.shippingDateEnd } : {}),
      ...(params.shippingDateStart ? { shippingDateStart: params.shippingDateStart } : {}),
      ...(params.customer ? { customer: params.customer } : {}),
      ...(params.itemCode ? { itemCode: params.itemCode } : {}),
      ...(params.itemName ? { itemName: params.itemName } : {}),
      ...(params.soNumber ? { soNumber: params.soNumber } : {}),
      ...(params.soStatus ? { soStatus: params.soStatus } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

export const getCustomerList = async (params: IPropsListCustomer) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/customer', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.code ? { code: params.code } : {})
    }
  })
}

import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

import type { IPropsQueryParamsSalesOrderPicklist, IPropsPickProduct } from 'src/types'

export const getListDataTable = async (params: IPropsQueryParamsSalesOrderPicklist) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.masterWarehouseName ? { masterWarehouseName: params.masterWarehouseName } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.customerCode ? { customerCode: params.customerCode } : {}),
      ...(params.customerName ? { customerName: params.customerName } : {}),
      ...(params.purchaseOrderNumber ? { purchaseOrderNumber: params.purchaseOrderNumber } : {}),
      ...(params.salesOrderNumber ? { salesOrderNumber: params.salesOrderNumber } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const getDetailSalesPicklist = async (salesOrderId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/detail/${salesOrderId}`
  )
}

export const putStartPicklist = async (salesOrderId: string) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/start/${salesOrderId}`
  )
}

export const putEndPicklist = async (salesOrderId: string, salesOrderPickListUserId: string) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/end/${salesOrderId}/${salesOrderPickListUserId}`
  )
}

export const postPickUpProduct = async (salesOrderPickListUserId: string, params: IPropsPickProduct) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/pick-up/${salesOrderPickListUserId}`,
    params
  )
}

export const getProductListPicklist = async (salesOrderId: string, pickListId: string | null) => {
  if (pickListId) {
    return await utils.HttpClient.get(
      `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/product-list/${salesOrderId}`,
      {
        params: {
          ...(pickListId ? { pickListId } : {})
        }
      }
    )
  }
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/product-list/${salesOrderId}`
  )
}

export const searchOrQrcodeProduct = async (uniqueCode: string, pickListId: string | null) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/get-inventory-data/${uniqueCode}`,
    {
      params: {
        ...(pickListId ? { pickListId } : {})
      }
    }
  )
}

export const putCloseSalesPicklist = async (salesOrderId: string) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/sales-order-pick-list/close/${salesOrderId}`
  )
}

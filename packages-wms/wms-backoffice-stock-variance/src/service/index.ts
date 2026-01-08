import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'

import { IPropsListStockVariance, IParamsWithdraw, TPropsDetail, TParamsCheckbox } from 'src/types'

export const getListDataTable = async (params: IPropsListStockVariance) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/inventory-adjustment', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.type ? { type: params.type } : {}),
      ...(params.date ? { date: params.date } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.inventoryAdjustmentNumber ? { inventoryAdjustmentNumber: params.inventoryAdjustmentNumber } : {}),
      ...(params.warehouseName ? { warehouse: params.warehouseName } : {}),
      ...(params.sites ? { sites: params.sites } : {}),
      ...(params.brand ? { brand: params.brand } : {})
    }
  })
}

export const getDetailStockVariance = async (inventoryAdjustmentId: string, params: TPropsDetail) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}/stock-variance`,
    {
      params: {
        limit: params.limit,
        pageIndex: params.pageIndex,
        ...(params.orderBy ? { orderBy: params.orderBy } : {}),
        ...(params.sortBy ? { sortBy: params.sortBy } : {}),
        ...(params.expiredDate ? { expiredDate: dayjs(params.expiredDate).format('YYYY-MM-DD') } : {}),
        ...(params.itemCode ? { itemCode: params.itemCode } : {}),
        ...(params.itemName ? { itemName: params.itemName } : {}),
        ...(params.location ? { location: params.location } : {}),
        ...(params.qtyAfter ? { qtyAfter: params.qtyAfter } : {}),
        ...(params.qtyBefore ? { qtyBefore: params.qtyBefore } : {}),
        ...(params.qtyVariance ? { qtyVariance: params.qtyVariance } : {}),
        ...(params.unitOfMeasureName ? { unitOfMeasureName: params.unitOfMeasureName } : {}),
        ...(params.valueCounted ? { valueCounted: params.valueCounted } : {}),
        ...(params.valueStock ? { valueStock: params.valueStock } : {}),
        ...(params.valueVariance ? { valueVariance: params.valueVariance } : {}),
        ...(params.priceEnd ? { priceEnd: params.priceEnd } : {}),
        ...(params.priceStart ? { priceStart: params.priceStart } : {}),
        ...(params.bucketCode ? { bucketCode: params.bucketCode } : {}),
        ...(params.qtyAfter ? { qtyAfter: params.qtyAfter } : {}),
        ...(params.storage ? { storage: params.storage } : {}),
        ...(params.valueCountedEnd ? { valueCountedEnd: params.valueCountedEnd } : {}),
        ...(params.valueCountedStart ? { valueCountedStart: params.valueCountedStart } : {}),
        ...(params.valueStockEnd ? { valueStockEnd: params.valueStockEnd } : {}),
        ...(params.valueStockStart ? { valueStockStart: params.valueStockStart } : {}),
        ...(params.valueVarianceEnd ? { valueVarianceEnd: params.valueVarianceEnd } : {}),
        ...(params.valueVarianceStart ? { valueVarianceStart: params.valueVarianceStart } : {})
      }
    }
  )
}

export const putAuthorized = async (inventoryAdjustmentId: string) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}/AUTHORIZED`
  )
}

export const putWithdraw = async (params: IParamsWithdraw) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/withdraw-stock-variance`,
    params
  )
}

export const getExportData = async (inventoryAdjustmentId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory-adjustment/download/${inventoryAdjustmentId}/stock-variance`,
    {
      responseType: 'blob'
    }
  )
}

export const postPickIdDetailTable = async (
  data: TParamsCheckbox,
  params: TPropsDetail,
  inventoryAdjustmentId: string
) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}/stock-variance`,
    data,
    {
      params: {
        ...(params.expiredDate ? { expiredDate: dayjs(params.expiredDate).format('YYYY-MM-DD') } : {}),
        ...(params.itemCode ? { itemCode: params.itemCode } : {}),
        ...(params.itemName ? { itemName: params.itemName } : {}),
        ...(params.location ? { location: params.location } : {}),
        ...(params.qtyAfter ? { qtyAfter: params.qtyAfter } : {}),
        ...(params.qtyBefore ? { qtyBefore: params.qtyBefore } : {}),
        ...(params.qtyVariance ? { qtyVariance: params.qtyVariance } : {}),
        ...(params.unitOfMeasureName ? { unitOfMeasureName: params.unitOfMeasureName } : {}),
        ...(params.valueCounted ? { valueCounted: params.valueCounted } : {}),
        ...(params.valueStock ? { valueStock: params.valueStock } : {}),
        ...(params.valueVariance ? { valueVariance: params.valueVariance } : {}),
        ...(params.price ? { price: params.price } : {}),
        ...(params.bucketCode ? { bucketCode: params.bucketCode } : {}),
        ...(params.qtyAfter ? { qtyAfter: params.qtyAfter } : {}),
        ...(params.storage ? { storage: params.storage } : {}),
        ...(params.valueCountedEnd ? { valueCountedEnd: params.valueCountedEnd } : {}),
        ...(params.valueCountedStart ? { valueCountedStart: params.valueCountedStart } : {}),
        ...(params.valueStockEnd ? { valueStockEnd: params.valueStockEnd } : {}),
        ...(params.valueStockStart ? { valueStockStart: params.valueStockStart } : {}),
        ...(params.valueVarianceEnd ? { valueVarianceEnd: params.valueVarianceEnd } : {}),
        ...(params.valueVarianceStart ? { valueVarianceStart: params.valueVarianceStart } : {})
      }
    }
  )
}

export const postPickIdMainTable = async (data: TParamsCheckbox, params: IPropsListStockVariance) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/stock-variance/exports',
    data,
    {
      params: {
        ...(params.type ? { type: params.type } : {}),
        ...(params.date ? { date: params.date } : {}),
        ...(params.status ? { status: params.status } : {}),
        ...(params.inventoryAdjustmentNumber ? { inventoryAdjustmentNumber: params.inventoryAdjustmentNumber } : {}),
        ...(params.warehouseName ? { warehouse: params.warehouseName } : {}),
        ...(params.sites ? { sites: params.sites } : {}),
        ...(params.brand ? { brand: params.brand } : {})
      }
    }
  )
}

export const postDownloadStockVariance = async (data: TParamsCheckbox) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory-adjustment/download/stock-variance/exports',
    data,
    {
      responseType: 'blob',
      headers: {
        Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      }
    }
  )
}

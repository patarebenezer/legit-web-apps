import * as utils from '@backoffice/utils'
import { formatSentence } from 'src/utils'
import { IPropsListInHouseTransferPicklist, IPropsPickProductInHouseTransferPickList, IPropsEnd } from '../types'

export const inHouseTransferPicklistOnRequestGetList = async (params: IPropsListInHouseTransferPicklist) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-pick-list', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code.toUpperCase() } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.transferDate ? { transferDate: params.transferDate } : {}),
      ...(params.warehouseFrom ? { warehouseFrom: formatSentence(params.warehouseFrom) } : {}),
      ...(params.warehouseTo ? { warehouseTo: formatSentence(params.warehouseTo) } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const inHouseTransferPicklistOnRequestGetDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-pick-list/${id}`)
}

export const inHouseTransferPicklistOnRequestGetProductList = async (
  transferInhouseRequestId: string,
  pickListId: string | null
) => {
  if (pickListId) {
    return await utils.HttpClient.get(
      `/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-pick-list/product/${transferInhouseRequestId}`,
      {
        params: {
          ...(pickListId ? { pickListId } : {})
        }
      }
    )
  }
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-pick-list/product/${transferInhouseRequestId}`
  )
}

export const inHouseTransferPicklistOnRequestGetGuidanceList = async (id: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/product-inventory/guidance/${id}/MAIN`)
}

export const inHouseTransferPicklistOnRequestGetInventoryWarehouse = async (
  uniqueCode: string,
  warehouseId: number
) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/product-inventory/get-inventory-warehouse/${uniqueCode}/${warehouseId}`
  )
}

export const inHouseTransferPicklistOnRequestProductPickUp = async (
  id: string,
  params: IPropsPickProductInHouseTransferPickList
) => {
  return await utils.HttpClient.put(
    `api/supply-chain/v1/backoffice/inventory/transfer-inhouse-pick-list/pick-up/${id}`,
    params
  )
}

export const inHouseTransferPicklistOnRequestStartPickList = async (id: string) => {
  return await utils.HttpClient.put(`api/supply-chain/v1/backoffice/inventory/transfer-inhouse-pick-list/start/${id}`)
}

export const inHouseTransferPicklistOnRequestEndPickList = async (id: string) => {
  return await utils.HttpClient.put(`api/supply-chain/v1/backoffice/inventory/transfer-inhouse-pick-list/end/${id}`)
}

export const closeTransferPicklist = async (params: IPropsEnd) => {
  const { transferInhouseRequestId } = params
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-request/close/${transferInhouseRequestId}`
  )
}

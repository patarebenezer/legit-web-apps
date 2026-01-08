import * as utils from '@backoffice/utils'
import { TPropsStorageMovementList, TRegisterBasket, TMoveBasket } from 'src/types'

const BASE_API = '/api/supply-chain/v1/backoffice/inventory'

export const getListTable = async (props: TPropsStorageMovementList) => {
  return await utils.HttpClient.get(`${BASE_API}/storage-movement`, {
    params: {
      limit: props.limit,
      pageIndex: props.pageIndex,
      ...(props.orderBy ? { orderBy: props.orderBy } : {}),
      ...(props.sortBy ? { sortBy: props.sortBy } : {}),
      ...(props.capacity ? { capacity: props.capacity } : {}),
      ...(props.rack ? { rack: props.rack } : {}),
      ...(props.location ? { location: props.location } : {}),
      ...(props.storage ? { storage: props.storage } : {}),
      ...(props.warehouseName ? { warehouseName: props.warehouseName } : {})
    }
  })
}

export const getRackByCode = async (code: string) => {
  return await utils.HttpClient.get(`${BASE_API}/storage-movement/${code}`)
}

export const getInventoryProduct = async (id: string, masterWarehouseId: number) => {
  // return console.log('PAYLOAD', `${BASE_API}/product-inventory/get-inventory-warehouse/${id}/${masterWarehouseId}`)

  return await utils.HttpClient.get(`${BASE_API}/product-inventory/get-inventory-warehouse/${id}/${masterWarehouseId}`)
}

export const putRegisterBasket = async (params: TRegisterBasket) => {
  return await utils.HttpClient.put(
    `${BASE_API}/storage-movement/${params.rackId}/attach/${params.productInventoryBucketId}`
  )
}

export const putMoveBasket = async (params: TMoveBasket) => {
  return await utils.HttpClient.put(`${BASE_API}/storage-movement/move`, params)
}

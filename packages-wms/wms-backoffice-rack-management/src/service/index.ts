import * as utils from '@backoffice/utils'
import { IPropsListRackManagement, TParamsGetListWarehouse, TParamsSubmit, TParamsUpdate } from 'src/types'

const BASE_API = '/api/supply-chain/v1/backoffice/inventory'

export const getListTable = async (props: IPropsListRackManagement) => {
  return await utils.HttpClient.get(`${BASE_API}/master-storage`, {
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

export const getListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { sites, search } = params

  return await utils.HttpClient.get(`${BASE_API}/master-warehouse/get-by-custom-id`, {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search: search } : {})
    }
  })
}

export const getListStockLocation = async (search: string) => {
  return await utils.HttpClient.get(`${BASE_API}/warehouse-type/get-list`, {
    params: {
      ...(search ? { search: search } : {})
    }
  })
}

export const getDetail = async (masterStorageId: string) => {
  return await utils.HttpClient.get(`${BASE_API}/master-storage/${masterStorageId}`)
}

export const getDetailRack = async (rackId: string) => {
  return await utils.HttpClient.get(`${BASE_API}/master-storage/rack/${rackId}`)
}

export const postSubmitStorage = async (params: TParamsSubmit) => {
  return await utils.HttpClient.post(`${BASE_API}/master-storage`, params)
}

export const putSubmitStorage = async (params: TParamsUpdate, masterStorageId: string) => {
  return await utils.HttpClient.put(`${BASE_API}/master-storage/${masterStorageId}`, params)
}

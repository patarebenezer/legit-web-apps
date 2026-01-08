import * as utils from '@backoffice/utils'
import { IPropsListItemWarehouse, IPropsAddItemWarehouse, IPopsSearchProduct } from '../types'

export const itemWarehouseOnrequestGetList = async (params: IPropsListItemWarehouse) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/product-warehouse', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.warehouseName ? { warehouseName: params.warehouseName } : {}),
      ...(params.warehouseCode ? { warehouseCode: params.warehouseCode } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.currentSOH ? { currentSOH: params.currentSOH } : {}),
      ...(params.parStock ? { parStock: params.parStock } : {}),
      ...(params.averagePrice ? { averagePrice: params.averagePrice } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const itemWarehouseOnRequestGetListProduct = async (params: IPopsSearchProduct) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-name-or-code', {
    params: {
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const itemWarehouseOnRequestDelete = async (id: string) => {
  return await utils.HttpClient.delete('/api/supply-chain/v1/backoffice/inventory/product-warehouse/' + id)
}

export const itemWarehouseOnRequestGetListWarehouseMaster = async (searchParam: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-list', {
    params: {
      ...(searchParam ? { search: searchParam } : {})
    }
  })
}

export const itemWarehouseOnRequestAdd = async (params: IPropsAddItemWarehouse) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/product-warehouse', params)
}

export const itemWarehouseOnRequestDetail = async (id: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/product-warehouse/' + id)
}

export const getExportData = async (params: IPropsListItemWarehouse) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/product-warehouse/download', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.warehouseName ? { warehouseName: params.warehouseName } : {}),
      ...(params.warehouseCode ? { warehouseCode: params.warehouseCode } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.currentSOH ? { currentSOH: params.currentSOH } : {}),
      ...(params.parStock ? { parStock: params.parStock } : {}),
      ...(params.averagePrice ? { averagePrice: params.averagePrice } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/product-warehouse/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/product-warehouse/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

import * as utils from '@backoffice/utils'
import {
  IPropsParamsProductList,
  IPropsParamsUom,
  IParamsPostSubmit,
  IPopsParamsListGenerate,
  IParamsPostAddProductInventory,
  IParamsPutUpdateQty,
  IPropsListStockAdjustment,
  IPropsGetListStockLocation,
  IPropsGenerate,
  IPropsDetail,
  IPropsImportStockAdjustment,
  TParamsListWarehouseById
} from 'src/types'
import dayjs from 'dayjs'

export const getListDataTable = async (params: IPropsListStockAdjustment) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/inventory-adjustment', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      type: params.type,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.date ? { date: dayjs(params.date).format('YYYY-MM-DD') } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.inventoryAdjustmentNumber ? { inventoryAdjustmentNumber: params.inventoryAdjustmentNumber } : {}),
      ...(params.warehouseName ? { warehouse: params.warehouseName } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const putGenerate = async (inventoryAdjustmentId: string) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}/generate`
  )
}

export const putUpdateQtyInventory = async (params: IParamsPutUpdateQty) => {
  const { inventoryAdjustmentProductInventoryId, qty } = params
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentProductInventoryId}/qty-product-inventory`,
    { qty }
  )
}

export const postSubmit = async (params: IParamsPostSubmit) => {
  const { sites, ...rest } = params
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/inventory-adjustment', rest, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const postSubmitV2 = async (params: IParamsPostSubmit, inventoryAdjustmentId: string) => {
  const { sites, ...rest } = params
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}`,
    rest,
    {
      params: {
        ...(sites ? { sites } : {})
      }
    }
  )
}

export const putUpdateWithdraw = async (inventoryAdjustmentId: string) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}`
  )
}

export const postSubmitProductInventory = async (
  inventoryAdjustmentId: string,
  params: IParamsPostAddProductInventory
) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}/add-product-inventory`,
    params
  )
}

export const getGenerate = async (inventoryAdjustmentId: string, params: IPopsParamsListGenerate) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}`,
    {
      params: {
        limit: params.limit,
        pageIndex: params.pageIndex,
        ...(params.orderBy ? { orderBy: params.orderBy } : {}),
        ...(params.sortBy ? { sortBy: params.sortBy } : {}),
        ...(params.expiredDate ? { expiredDate: dayjs(params.expiredDate).format('YYYY-MM-DD') } : {}),
        ...(params.itemCode ? { itemCode: params.itemCode } : {}),
        ...(params.location ? { location: params.location } : {}),
        ...(params.price ? { price: params.price } : {}),
        ...(params.qtyAfter ? { qtyAfter: params.qtyAfter } : {}),
        ...(params.qtyBefore ? { qtyBefore: params.qtyBefore } : {}),
        ...(params.qtyVariance ? { qtyVariance: params.qtyVariance } : {}),
        ...(params.unitOfMeasureName ? { unitOfMeasureName: params.unitOfMeasureName } : {}),
        ...(params.valueCounted ? { valueCounted: params.valueCounted } : {}),
        ...(params.valueStock ? { valueStock: params.valueStock } : {}),
        ...(params.valueVariance ? { valueVariance: params.valueVariance } : {})
      }
    }
  )
}

export const getGenerateV2 = async (params: IPropsGenerate) => {
  const { sites, ...rest } = params
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/generate`, rest, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const getWarehouseAccount = async (sites?: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/warehouse', {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const getProductList = async (param: IPropsParamsProductList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(param.code ? { code: param.code } : {}),
      ...(param.name ? { name: param.name } : {}),
      ...(param.sites ? { sites: param.sites } : {}),
      ...(param.firstMasterWarehouse ? { firstMasterWarehouse: param.firstMasterWarehouse } : {})
    }
  })
}

export const getItemForUom = async (params: IPropsParamsUom, id: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.uOMLevel ? { uOMLevel: params.uOMLevel } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const getDetail = async (params: IPropsDetail, inventoryAdjustmentId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/${inventoryAdjustmentId}`,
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
        ...(params.price ? { price: params.price } : {}),
        ...(params.bucketCode ? { bucketCode: params.bucketCode } : {}),
        ...(params.qtyAfter ? { qtyAfter: params.qtyAfter } : {}),
        ...(params.storage ? { storage: params.storage } : {})
      }
    }
  )
}

export const getProductInventory = async (uniqueCode: string, sites: string, masterWarehouseId?: number) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/product-inventory/get-inventory-warehouse/${uniqueCode}`,
    {
      params: {
        ...(sites ? { sites } : {}),
        ...(masterWarehouseId ? { masterWarehouseId } : {})
      }
    }
  )
}

export const getListStockLocation = async (params: IPropsGetListStockLocation) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/locations', {
    params: {
      ...(params.search ? { search: params.search } : {}),
      ...(params.masterWarehouseId ? { masterWarehouseId: params.masterWarehouseId } : {})
    }
  })
}

export const getCheckHasDraft = async (sites?: string, masterWarehouseId?: number) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/has-draft', {
    params: {
      type: 'MONTHLY',
      ...(sites ? { sites } : {}),
      ...(masterWarehouseId ? { masterWarehouseId } : {})
    }
  })
}

export const getExportData = async (inventoryAdjustmentId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory-adjustment/download/${inventoryAdjustmentId}/stock-adjustment`,
    {
      responseType: 'blob'
    }
  )
}

export const getExcelTemplate = async (inventoryAdjustmentId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory-adjustment/download/template/${inventoryAdjustmentId}`,
    {
      responseType: 'blob'
    }
  )
}

export const postImportFile = async (params: IPropsImportStockAdjustment) => {
  const { files, sites, masterWarehouseId, inventoryAdjustmentId } = params
  const formData = new FormData()
  formData.append('file', files[0])
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/upload/${inventoryAdjustmentId}`,
    formData,
    {
      headers: {
        ['Content-Type']: 'multipart/form-data'
      },
      responseType: 'blob',
      params: {
        type: 'MONTHLY',
        ...(sites ? { sites } : {}),
        ...(masterWarehouseId ? { masterWarehouseId } : {})
      }
    }
  )
}

export const getListWarehouseByCustomId = async (params: TParamsListWarehouseById) => {
  const { inventoryAdjustmentType, search, sites } = params
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search } : {}),
      ...(inventoryAdjustmentType ? { inventoryAdjustmentType } : {})
    }
  })
}

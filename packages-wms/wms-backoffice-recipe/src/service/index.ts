import * as utils from '@backoffice/utils'
import {
  IPropsListRecipe,
  IPropsAddRecipe,
  IDeleteRecipe,
  IPropsGetListStockLocation,
  IDeleteRecipeMultiple,
  IPropsGetListProduct
} from 'src/types'

export const recipeOnrequestGetList = async (params: IPropsListRecipe) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/recipe`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.materialProductCode ? { materialProductCode: params.materialProductCode } : {}),
      ...(params.materialProductName ? { materialProductName: params.materialProductName } : {}),
      ...(params.qtyUnit ? { qtyUnit: params.qtyUnit } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.substituteProductCode ? { substituteProductCode: params.substituteProductCode } : {}),
      ...(params.substituteSeq ? { substituteSeq: params.substituteSeq } : {}),
      ...(params.scrapFactor ? { scrapFactor: params.scrapFactor } : {}),
      ...(params.deductWarehouseTypeName ? { deductWarehouseTypeName: params.deductWarehouseTypeName } : {}),
      ...(params.isBackflush ? { isBackflush: params.isBackflush } : {}),
      ...(params.yield ? { yield: params.yield } : {}),
      ...(params.yieldUom ? { yieldUom: params.yieldUom } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const recipeOnrequestAdd = async (params: IPropsAddRecipe) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/recipe', { ...params })
  } catch (error) {
    console.log('error>> RecipeOnrequestAdd', error)
  }
}

export const recipeOnrequestDeleteMultiple = async (params: IDeleteRecipeMultiple) => {
  try {
    return await utils.HttpClient.put('/api/supply-chain/v1/backoffice/inventory/recipe/multiple-recipe', {
      ...params
    })
  } catch (error) {
    console.log('error>> MULTIPLE DELETE RECIPE', error)
  }
}

export const recipeOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/recipe/${id}`)
}

export const recipeOnrequestDelete = async (params: IDeleteRecipe) => {
  return await utils.HttpClient.delete(`/api/supply-chain/v1/backoffice/inventory/recipe/${params.recipeId}`)
}

export const recipeOnrequestUpdate = async (params: IPropsAddRecipe, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/recipe/${id}`, params)
}

export const getListStockLocation = async (params: IPropsGetListStockLocation) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-type/get-list', {
    params: {
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const getProduct = async (params: IPropsGetListProduct) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/get-by-params', {
    params: {
      ...(params.isMenu == null ? {} : { isMenu: params.isMenu }),
      ...(params.search ? { search: params.search } : {}),
      ...(params.sites ? { sites: params.sites } : {}),
      ...(params.source ? { source: params.source } : {})
    }
  })
}

export const getUomConvertion = async (masterProductId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${masterProductId}?limit=10&orderBy=createdAt&pageIndex=0&sortBy=asc&uOMLevel=LEVEL1`
  )
}

export const getExportData = async (params: IPropsListRecipe) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/recipe/download', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.materialProductCode ? { materialProductCode: params.materialProductCode } : {}),
      ...(params.materialProductName ? { materialProductName: params.materialProductName } : {}),
      ...(params.qtyUnit ? { qtyUnit: params.qtyUnit } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.substituteProductCode ? { substituteProductCode: params.substituteProductCode } : {}),
      ...(params.substituteSeq ? { substituteSeq: params.substituteSeq } : {}),
      ...(params.scrapFactor ? { scrapFactor: params.scrapFactor } : {}),
      ...(params.deductWarehouseTypeName ? { deductWarehouseTypeName: params.deductWarehouseTypeName } : {}),
      ...(params.isBackflush ? { isBackflush: params.isBackflush } : {}),
      ...(params.yield ? { yield: params.yield } : {}),
      ...(params.yieldUom ? { yieldUom: params.yieldUom } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/recipe/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/recipe/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

export const getExcelTemplateUpdate = async (params: IPropsListRecipe) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/recipe/update-template', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.materialProductCode ? { materialProductCode: params.materialProductCode } : {}),
      ...(params.materialProductName ? { materialProductName: params.materialProductName } : {}),
      ...(params.qtyUnit ? { qtyUnit: params.qtyUnit } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.substituteProductCode ? { substituteProductCode: params.substituteProductCode } : {}),
      ...(params.substituteSeq ? { substituteSeq: params.substituteSeq } : {}),
      ...(params.scrapFactor ? { scrapFactor: params.scrapFactor } : {}),
      ...(params.deductWarehouseTypeName ? { deductWarehouseTypeName: params.deductWarehouseTypeName } : {}),
      ...(params.isBackflush ? { isBackflush: params.isBackflush } : {}),
      ...(params.yield ? { yield: params.yield } : {}),
      ...(params.yieldUom ? { yieldUom: params.yieldUom } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    },
    responseType: 'blob'
  })
}

export const postImportFileUpdate = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/recipe/update-import`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

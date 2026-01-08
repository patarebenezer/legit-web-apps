import * as utils from '@backoffice/utils'
import {
  IFormInputStep4,
  IProductTempSubmitStep1,
  IProductTempSubmitStep2,
  IProductTempSubmitStep3,
  IProductTempSubmitStep4,
  IPropsAddItemsBundle,
  IPropsAddUomConversionLv1,
  IPropsAddUomConversionLv2,
  IPropsListItems,
  IPropsUpdateItems
} from '../types'

export const itemsOnrequestGetList = async (params: IPropsListItems) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.itemCode ? { productCode: params.itemCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.productCode ? { masterProductCode: params.productCode } : {}),
      ...(params.baseUnitOfMeasureValue ? { baseUnitOfMeasure: params.baseUnitOfMeasureValue } : {}),
      ...(params.source ? { source: params.source } : {}),
      ...(params.isActive ? { isActive: params.isActive } : {}),
      ...(params.pOToleranceOver ? { pOToleranceOver: params.pOToleranceOver } : {}),
      ...(params.taxable ? { taxable: params.taxable } : {})
    }
  })
}

export const itemsOnrequestAdd = async (params: IPropsAddItemsBundle) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/item', params)
}

export const itemsTempGetDetail = async (id: any) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item-temp/${id}`)
}

export const itemsTempSubmitUpdateStep1 = async (id: string, payload: IProductTempSubmitStep1) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/item-temp/step-1?masterProductId=${id}`,
    payload
  )
}

export const itemsTempSubmitStep1 = async (payload: IProductTempSubmitStep1) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/item-temp/step-1`, payload)
}

export const itemsTempSubmitStep2 = async (uid: string, payload: IProductTempSubmitStep2) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/item-temp/step-2/${uid}`, payload)
}

export const itemsTempSubmitStep3 = async (uid: string, payload: IProductTempSubmitStep3) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/item-temp/step-3/${uid}`, payload)
}

export const itemsTempSubmitStep4 = async (uid: string, payload: IFormInputStep4) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/item-temp/step-4/${uid}`, payload)
}

export const itemsTempSubmit = async (uid: string) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/item-temp/submit/${uid}`, {})
}

export const itemsOnrequestAddUomConversionLv1 = async (params: IPropsAddUomConversionLv1) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/item/register-uom-conversion', params)
}

export const itemsOnrequestAddUomConversionLv2 = async (params: IPropsAddUomConversionLv2) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/item/register-uom-conversion-level-2',
    params
  )
}

export const itemsOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/${id}`)
}

export const itemsOnrequestUpdate = async (params: IPropsUpdateItems, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/item/${id}`, params)
}

export const getListOptionProduct = async (params: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/master-product-code?${params}limit=100&orderBy=createdAt&pageIndex=0&sortBy=asc`
  )
}

export const getListOptionUOM = async (isBase: any) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/unit-of-measure?${isBase}limit=1000&orderBy=createdAt&pageIndex=0&sortBy=desc`
  )
}

export const getListAllOptionUOM = async (name: string) => {
  let query = ''
  if (name !== '') {
    query = `name=${name}&`
  }
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/unit-of-measure?limit=1000&${query}orderBy=createdAt&pageIndex=0&sortBy=desc`
  )
}

export const getListOptionUOMLv1 = async (id: any) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${id}?limit=100&orderBy=createdAt&pageIndex=0&sortBy=asc&uOMLevel=LEVEL1`
  )
}

export const getDetailItem = async (id: any) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/${id}`)
}

export const getDetailUom = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/unit-of-measure/${id}`)
}

export const checkUOMConversion = async (id: any) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/check-uom-conversion/${id}`)
}

export const checkItem = async (id: any) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/check-master_product/${id}`)
}

export const getExportData = async (params: IPropsListItems) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/item/download', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.itemCode ? { productCode: params.itemCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.productCode ? { masterProductCode: params.productCode } : {}),
      ...(params.baseUnitOfMeasureValue ? { baseUnitOfMeasure: params.baseUnitOfMeasureValue } : {}),
      ...(params.source ? { source: params.source } : {}),
      ...(params.isActive ? { isActive: params.isActive } : {}),
      ...(params.pOToleranceOver ? { pOToleranceOver: params.pOToleranceOver } : {}),
      ...(params.taxable ? { taxable: params.taxable } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/item/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

export const getExcelTemplateUpdate = async (params: IPropsListItems) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/item/update-template', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.itemCode ? { productCode: params.itemCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.productCode ? { masterProductCode: params.productCode } : {}),
      ...(params.baseUnitOfMeasureValue ? { baseUnitOfMeasure: params.baseUnitOfMeasureValue } : {}),
      ...(params.source ? { source: params.source } : {}),
      ...(params.isActive ? { isActive: params.isActive } : {}),
      ...(params.pOToleranceOver ? { pOToleranceOver: params.pOToleranceOver } : {}),
      ...(params.taxable ? { taxable: params.taxable } : {})
    },
    responseType: 'blob'
  })
}

export const postImportFileUpdate = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/item/update-import`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

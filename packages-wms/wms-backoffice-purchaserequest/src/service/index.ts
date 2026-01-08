import * as utils from '@backoffice/utils'
import dayjs from 'dayjs'
import {
  IPropsListPurchaseRequest,
  IPropsUpdatePurchaseRequest,
  IPropsRegisterPurchaseRequest,
  IPropsSearchMasterWarehouse,
  IPropsSearchProductList,
  IPropsGetListFilterStatuses
} from '../types'

export const purchasaeOnrequestGetList = async (params: IPropsListPurchaseRequest) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/purchase-request', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.additionalInfo ? { additionalInfo: params.additionalInfo } : {}),
      ...(params.masterWarehouseName ? { masterWarehouseName: params.masterWarehouseName } : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.purchaseRequestCode ? { purchaseRequestCode: params.purchaseRequestCode } : {}),
      ...(params.purchaseRequestDateStart
        ? { purchaseRequestDateStart: dayjs(params.purchaseRequestDateStart).format('YYYY-MM-DD') }
        : {}),
      ...(params.purchaseRequestDateEnd
        ? { purchaseRequestDateEnd: dayjs(params.purchaseRequestDateEnd).format('YYYY-MM-DD') }
        : {}),
      ...(params.requiredDateStart ? { requiredDateStart: dayjs(params.requiredDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.requiredDateEnd ? { requiredDateEnd: dayjs(params.requiredDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.purchaseRequestStatus ? { purchaseRequestStatus: params.purchaseRequestStatus } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      sortBy: 'desc'
    }
  })
}

export const generateCode = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/purchase-request/generate-code')
}

export const getBranch = async (params: IPropsSearchMasterWarehouse) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const getUomConvertion = async (masterProductId: number) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${masterProductId}?limit=10&orderBy=createdAt&pageIndex=0&sortBy=asc&uOMLevel=LEVEL1`
  )
}

export const getDropdownProductList = async (params: IPropsSearchProductList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {})
    }
  })
}

export const purchaseOnrequestAdd = async (params: IPropsRegisterPurchaseRequest) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/purchase-request', params)
  } catch (error) {
    console.log('error>Purchase Request Onrequest Submit', error)
  }
}

export const purchaseOnrequestDraft = async (params: IPropsRegisterPurchaseRequest) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/purchase-request/draft', params)
  } catch (error) {
    console.log('error>Purchase Request Onrequest Draft', error)
  }
}

export const purchaseOnrequestDetail = async (purchaseRequestId: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/purchase-request/${purchaseRequestId}`)
}

export const purchaseOnrequestUpdate = async (params: IPropsUpdatePurchaseRequest, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/purchase-request/${id}`, params)
}

export const purchaseOnrequestGetListFilterStatuses = async (params: IPropsGetListFilterStatuses) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/general-variable', params)
}

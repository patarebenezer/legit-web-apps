import dayjs from 'dayjs'
import * as utils from '@backoffice/utils'
import {
  IPropsAddTransferRequest,
  IPropsGetListFilterStatuses,
  IPropsListProduct,
  IPropsListTransferRequest,
  IPropsListUOM,
  IPropsUpdateTransferRequest,
  IParamsExport,
  IPropsGetListWarehouses,
  TParamsGetListMasterWarehouseForDestination
} from '../types'

export const transferRequestOnrequestGetList = async (params: IPropsListTransferRequest) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-request', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.destinationMasterWarehouseName
        ? { destinationMasterWarehouseName: params.destinationMasterWarehouseName }
        : {}),
      ...(params.notes ? { notes: params.notes } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const transferRequestOnrequestAdd = async (params: IPropsAddTransferRequest) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/transfer-request', params)
  } catch (error) {
    console.log('error>transferRequestOnrequestAdd', error)
  }
}

export const transferRequestOnrequestCheckItemsAvailability = async (params: IPropsAddTransferRequest) => {
  return await utils.HttpClient.post(
    '/api/supply-chain/v1/backoffice/inventory/transfer-request/check-product-warehouse',
    params
  )
}

export const transferRequestOnrequestAddAsDraft = async (params: IPropsAddTransferRequest) => {
  const { sites, ...rest } = params

  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/transfer-request/draft', rest, {
      params: {
        ...(sites ? { sites } : {})
      }
    })
  } catch (error) {
    console.log('error>transferRequestOnrequestAddAsDraft', error)
  }
}

export const transferRequestOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/transfer-request/${id}`)
}

export const transferRequestOnrequestUpdate = async (params: IPropsUpdateTransferRequest, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/transfer-request/${id}`, params)
}

export const putCancelTransaction = async (transferRequestId: string) => {
  return await utils.HttpClient.put(
    `/api/supply-chain/v1/backoffice/inventory/transfer-request/cancel/${transferRequestId}`,
    {}
  )
}

export const transferRequestOnrequestGetListMasterWarehouseForDestination = async (
  params: TParamsGetListMasterWarehouseForDestination
) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search } : {})
    }
  })
}

export const transferRequestOnrequestGetListMasterWarehouseForOrigin = async (params: IPropsGetListWarehouses) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-list', {
    params: {
      ...(params.search ? { search: params.search } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const transferRequestOnrequestGetListProduct = async (param: IPropsListProduct) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      isMenu: false,
      ...(param.code ? { code: param.code } : {}),
      ...(param.name ? { name: param.name } : {}),
      ...(param.sites ? { sites: param.sites } : {}),
      ...(param.firstMasterWarehouse ? { firstMasterWarehouse: param.firstMasterWarehouse } : {}),
      ...(param.secondMasterWarehouse ? { secondMasterWarehouse: param.secondMasterWarehouse } : {})
    }
  })
}

export const transferRequestOnrequestGetListUOM = async (params: IPropsListUOM, id: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      isTransferUOM: params.isTransferUOM,
      ...(params.uOMLevel ? { uOMLevel: params.uOMLevel } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const transferRequestOnrequestGetTransferRequestCode = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-request/generate-code')
}

export const transferRequestOnrequestGetListFilterStatuses = async (params: IPropsGetListFilterStatuses) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/general-variable', params)
}

export const deleteDraft = async (id: string) => {
  return await utils.HttpClient.delete(`/api/supply-chain/v1/backoffice/inventory/transfer-request/${id}`)
}

export const getExportData = async (params: IParamsExport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/transfer-request/download', {
    params: {
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.originMasterWarehouseName ? { originMasterWarehouseName: params.originMasterWarehouseName } : {}),
      ...(params.destinationMasterWarehouseName
        ? { destinationMasterWarehouseName: params.destinationMasterWarehouseName }
        : {}),
      ...(params.notes ? { notes: params.notes } : {}),
      ...(params.transferRequestCode ? { transferRequestCode: params.transferRequestCode } : {}),
      ...(params.transferRequestStatus ? { transferRequestStatus: params.transferRequestStatus } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-request/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/transfer-request/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

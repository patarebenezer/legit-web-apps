import * as utils from '@backoffice/utils'
import type {
  IPropsListCustomer,
  IPropsParamsProductList,
  IPropsParamsUom,
  IParamsSubmit,
  IPropsQueryParamsSalesOrder,
  IParamsExport,
  IApiGetListMasterWarehouseIdResponse,
  TParamsGetListMasterWarehouseIds
} from 'src/types'
import dayjs from 'dayjs'

export const getListDataTable = async (params: IPropsQueryParamsSalesOrder) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/sales-order', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.masterWarehouseName ? { masterWarehouseName: params.masterWarehouseName } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.customerCode ? { customerCode: params.customerCode } : {}),
      ...(params.customerName ? { customerName: params.customerName } : {}),
      ...(params.purchaseOrderNumber ? { purchaseOrderNumber: params.purchaseOrderNumber } : {}),
      ...(params.salesOrderNumber ? { salesOrderNumber: params.salesOrderNumber } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const getCustomerList = async (params: IPropsListCustomer) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/customer', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.code ? { code: params.code } : {})
    }
  })
}

export const getProductList = async (params: IPropsParamsProductList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      isMenu: false,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {}),
      ...(params.firstMasterWarehouse ? { firstMasterWarehouse: params.firstMasterWarehouse } : {})
    }
  })
}

export const getItemForUom = async (params: IPropsParamsUom, id: number) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/item/get-item-for-uom/${id}`, {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      isTransferUOM: true,
      ...(params.uOMLevel ? { uOMLevel: params.uOMLevel } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const getProductPrice = async (productId: number, customerId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/master-product-price/${productId}/${customerId}`
  )
}

export const submitSalesOrder = async (params: IParamsSubmit) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/sales-order', params)
  } catch (error) {
    console.log('error>sales order submit', error)
  }
}

export const submitDraftSalesOrder = async (params: IParamsSubmit) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/sales-order/draft', params)
  } catch (error) {
    console.log('error>sales order draft submit', error)
  }
}

export const getDetailSalesOrder = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/sales-order/detail/${id}`)
}

export const deleteDraftSalesOrder = async (id: string) => {
  return await utils.HttpClient.delete(`/api/supply-chain/v1/backoffice/inventory/sales-order/${id}`)
}

export const getWarehouseAccount = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/inventory-adjustment/warehouse')
}

export const getExportData = async (params: IParamsExport) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/sales-order/download', {
    params: {
      ...(params.masterWarehouseName ? { masterWarehouseName: params.masterWarehouseName } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.customerCode ? { customerCode: params.customerCode } : {}),
      ...(params.customerName ? { customerName: params.customerName } : {}),
      ...(params.purchaseOrderNumber ? { purchaseOrderNumber: params.purchaseOrderNumber } : {}),
      ...(params.salesOrderNumber ? { salesOrderNumber: params.salesOrderNumber } : {}),
      ...(params.deliveryDateStart ? { deliveryDateStart: dayjs(params.deliveryDateStart).format('YYYY-MM-DD') } : {}),
      ...(params.deliveryDateEnd ? { deliveryDateEnd: dayjs(params.deliveryDateEnd).format('YYYY-MM-DD') } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/sales-order/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/sales-order/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

export const getListMasterWarehouseIds = async (params: TParamsGetListMasterWarehouseIds) => {
  const { sites, search } = params

  return await utils.HttpClient.get<IApiGetListMasterWarehouseIdResponse>(
    '/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id',
    {
      params: {
        ...(sites ? { sites } : {}),
        ...(search ? { search } : {})
      }
    }
  )
}

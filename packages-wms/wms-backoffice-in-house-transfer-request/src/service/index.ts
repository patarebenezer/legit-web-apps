import * as utils from '@backoffice/utils'
import {
  ITableProps,
  IPopsSearchProduct,
  IParamsSubmit,
  TParamsGetWarehouse,
  TParamsGetListStockLocation
} from '../types'

export const inHousetransferRequestOnrequestGetList = async (params: ITableProps) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-request', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.warehouseFrom ? { warehouseFrom: params.warehouseFrom } : {}),
      ...(params.warehouseName ? { warehouseName: params.warehouseName } : {}),
      ...(params.transferDate ? { transferDate: params.transferDate } : {}),
      ...(params.warehouseTo ? { warehouseTo: params.warehouseTo } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const inHouseTransferRequestOnrequestGetListProduct = async (params: IPopsSearchProduct) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(params.isMenu == null ? {} : { isMenu: params.isMenu }),
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.sites ? { sites: params.sites } : {}),
      ...(params.firstMasterWarehouse ? { firstMasterWarehouse: params.firstMasterWarehouse } : {})
    }
  })
}

export const generateCode = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-request/generate-code')
}

export const getWarehouse = async (params: TParamsGetWarehouse) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search } : {})
    }
  })
}

export const getListWarehouseLocation = async (params: TParamsGetListStockLocation) => {
  const { search, masterWarehouseId } = params

  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/warehouse-type/get-by-master-warehouse-custom-id',
    {
      params: {
        ...(search ? { search } : {}),
        ...(masterWarehouseId ? { masterWarehouseId } : {})
      }
    }
  )
}

export const inhouseTransferOutOnrequestDetail = async (inHouseTransferReqId: string) => {
  return await utils.HttpClient.get(
    `/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-request/${inHouseTransferReqId}`
  )
}

export const inhouseReqSubmit = async (params: IParamsSubmit) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-request', params)
}

export const inhouseReqDraft = async (params: IParamsSubmit) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-request/draft', params)
}

export const deleteDraft = async (id: string) => {
  return await utils.HttpClient.delete(`/api/supply-chain/v1/backoffice/inventory/transfer-inhouse-request/${id}`)
}

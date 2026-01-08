import * as utils from '@backoffice/utils'
import {
  IPropsGetListStockLocation,
  IPropsParamsInventories,
  IPropParamsItemList,
  IPropsExportFile,
  IPropsParamsBrand,
  IApiGetThresholdIotAlertSensing,
  IApiGetAnomalyIotAlertSensing,
  IApiGetListOutletIotResponse
} from 'src/types'

export const getInventoriesStock = async (params: IPropsParamsInventories) => {
  return await utils.HttpClient.get(
    '/api/supply-chain/v1/backoffice/inventory/product-inventory/simple-inventory-dashboard',
    {
      params: {
        limit: params.limit,
        pageIndex: params.pageIndex,
        orderBy: params.orderBy,
        sortBy: params.sortBy,
        ...(params.masterWarehouseId ? { masterWarehouseId: params.masterWarehouseId } : {}),
        ...(params.masterProductId ? { masterProductId: params.masterProductId } : {}),
        ...(params.locationId ? { locationId: params.locationId } : {}),
        ...(params.brandCode ? { brandCode: params.brandCode } : {}),
        ...(params.brandName ? { brandName: params.brandName } : {})
      }
    }
  )
}

export const getExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/inventory-dashboard/download', {
    params: {
      ...(params.masterWarehouseId ? { masterWarehouseId: params.masterWarehouseId } : {}),
      ...(params.masterProductId ? { masterProductId: params.masterProductId } : {}),
      ...(params.locationId ? { locationId: params.locationId } : {}),
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.brandName ? { brandName: params.brandName } : {})
    },
    responseType: 'blob'
  })
}

export const getMasterWarehouse = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id')
}

export const getListStockLocation = async (params: IPropsGetListStockLocation) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-type/get-list', {
    params: {
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const getItems = async (param: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(param.code ? { code: param.code } : {}),
      ...(param.name ? { name: param.name } : {})
    }
  })
}

export const getListWarehouseLocation = async (param: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(param ? { search: param } : {}),
      isAreaManager: true
    }
  })
}

export const getListBrand = async (params: IPropsParamsBrand) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/brand', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'desc',
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.brandName ? { brandName: params.brandName } : {})
    }
  })
}

export const wmsGetAnomalyIotAlertSensing = async (params: string) => {
  return await utils.HttpClient.get<IApiGetAnomalyIotAlertSensing>(
    `/api/supply-chain/v1/iot-alert-sensing/anomaly/${params}`
  )
}

export const wmsGetListOutletIot = async (sites: string) => {
  return utils.HttpClient.get<IApiGetListOutletIotResponse>(`/api/supply-chain/v1/iot-alert-sensing/outlet`, {
    params: {
      ...(sites ? { sites: sites } : {})
    }
  })
}

export const wmsGetListTresholdIotAlertSensing = () => {
  return utils.HttpClient.get<IApiGetThresholdIotAlertSensing>(
    '/api/supply-chain/v1/iot-alert-sensing/config/treshould'
  )
}

export const wmsGeHistoryIotAlertSensing = async (params: string) => {
  return await utils.HttpClient.get<any>(`/api/supply-chain/v1/iot-alert-sensing/outlet/${params}`)
}

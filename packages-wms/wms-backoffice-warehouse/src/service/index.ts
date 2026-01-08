import * as utils from '@backoffice/utils'
import {
  IPropsListWarehouse,
  IPropsAddWarehouse,
  IPropsUpdateWarehouse,
  IPropsListStockLocation,
  TPropsListCoa
} from '../types'

export const warehouseOnrequestGetList = async (params: IPropsListWarehouse) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.address ? { address: params.address } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.persona ? { persona: params.persona } : {}),
      ...(params.sitesCode ? { sitesCode: params.sitesCode } : {}),
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.managementCode ? { managementCode: params.managementCode } : {})
    }
  })
}

export const warehouseOnrequestAdd = async (params: IPropsAddWarehouse) => {
  try {
    return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/master-warehouse', params)
  } catch (error) {
    console.log('error>warehouseOnrequestAdd', error)
  }
}

export const warehouseOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/master-warehouse/${id}`)
}

export const warehouseOnrequestUpdate = async (params: IPropsUpdateWarehouse, id: string) => {
  return await utils.HttpClient.put(`/api/supply-chain/v1/backoffice/inventory/master-warehouse/${id}`, params)
}

export const warehouseOnrequestGetListStockLocation = async (params: IPropsListStockLocation) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-type/get-list', {
    params: {
      ...(params.search ? { search: params.search } : {})
    }
  })
}

export const warehouseOnrequestGetListManagementCenter = async (managementCode: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/management-center', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'desc',
      ...(managementCode ? { managementCode } : {})
    }
  })
}

export const warehouseOnrequestGetListSite = async (sitesCode: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/sites', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'desc',
      ...(sitesCode ? { sitesCode } : {})
    }
  })
}

export const warehouseOnrequestGetListWarehousePersona = async (warehousePersonaName: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/warehouse-persona', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'desc',
      ...(warehousePersonaName ? { warehousePersonaName } : {})
    }
  })
}

export const warehouseOnrequestGetListBrand = async (brandCode: string, sitesCode: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/brand', {
    params: {
      limit: 10,
      orderBy: 'createdAt',
      pageIndex: 0,
      sortBy: 'desc',
      ...(brandCode ? { brandCode } : {}),
      ...(sitesCode ? { sitesCode } : {})
    }
  })
}

export const getExportData = async (params: IPropsListWarehouse) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/master-warehouse/download', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.address ? { address: params.address } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.persona ? { persona: params.persona } : {}),
      ...(params.sitesCode ? { sitesCode: params.sitesCode } : {}),
      ...(params.brandCode ? { brandCode: params.brandCode } : {}),
      ...(params.managementCode ? { managementCode: params.managementCode } : {})
    },
    responseType: 'blob'
  })
}

export const getExcelTemplate = async () => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/template', {
    responseType: 'blob'
  })
}

export const postImportFile = async (file: any) => {
  const params = new FormData()
  params.append('file', file[0])
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/master-warehouse/upload`, params, {
    headers: {
      ['Content-Type']: 'multipart/form-data'
    },
    responseType: 'blob'
  })
}

export const getListCoaAccount = async (params: TPropsListCoa) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/account', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.search ? { search: params.search } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

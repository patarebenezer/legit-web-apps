import * as utils from '@backoffice/utils'
import type { IPropsListPettyCash, IParamsSubmit, TParamsWarehouseById, TExportPettyCash } from 'src/types'
import dayjs from 'dayjs'

export const getListTable = async (params: IPropsListPettyCash) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/petty-cash', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      orderBy: params.orderBy,
      sortBy: params.sortBy,
      ...(params.submitDateFrom ? { submitDateFrom: dayjs(params.submitDateFrom).format('YYYY-MM-DD') } : {}),
      ...(params.submitDateTo ? { submitDateTo: dayjs(params.submitDateTo).format('YYYY-MM-DD') } : {}),
      ...(params.amount != null ? { amount: params.amount } : {}),
      ...(params.code ? { code: params.code } : {}),
      ...(params.reason ? { reason: params.reason } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    }
  })
}

export const getAdditionalInformation = async (sites: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/petty-cash/info', {
    params: {
      ...(sites ? { sites: sites } : {})
    }
  })
}

export const getReasonList = async (search: string) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/petty-cash/reasons', {
    params: {
      limit: 10,
      pageIndex: 0,
      orderBy: 'createdAt',
      sortBy: 'asc',
      ...(search ? { search: search } : {})
    }
  })
}

export const imageUploader = async (params: any) => {
  try {
    let data = new FormData()
    data.append('file', params.file)
    data.append('fileName', params.fileName)
    return await utils.HttpClient.post('/api/v1/storage/wms', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  } catch (error) {
    console.log('error>imageUploader', error)
  }
}

export const postSubmitPettyCash = async (params: IParamsSubmit, sites: string) => {
  return await utils.HttpClient.post('/api/supply-chain/v1/backoffice/inventory/petty-cash', params, {
    params: {
      ...(sites ? { sites } : {})
    }
  })
}

export const getDetail = async (pettyCashId: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/petty-cash/${pettyCashId}`)
}

export const getPresignImage = async (id: string) => {
  return await utils.HttpClient.get(`/api/v1/storage/wms/${id}/presignedUrl`)
}

export const getWarehouseById = async (params: TParamsWarehouseById) => {
  const { sites, search } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(sites ? { sites } : {}),
      ...(search ? { search } : {})
    }
  })
}

export const getExportData = async (params: TExportPettyCash) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/petty-cash-fund/download', {
    params: {
      ...(params.code ? { code: params.code } : {}),
      ...(params.submitDateFrom ? { submitDateFrom: dayjs(params.submitDateFrom).format('YYYY-MM-DD') } : {}),
      ...(params.submitDateTo ? { submitDateTo: dayjs(params.submitDateTo).format('YYYY-MM-DD') } : {}),
      ...(params.warehouse ? { warehouse: params.warehouse } : {}),
      ...(params.reason ? { reason: params.reason } : {}),
      ...(params.amount != null ? { amount: params.amount } : {}),
      ...(params.sites ? { sites: params.sites } : {})
    },
    responseType: 'blob'
  })
}

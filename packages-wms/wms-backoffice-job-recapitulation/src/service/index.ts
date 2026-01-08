import * as utils from '@backoffice/utils'

import type {
  IPropParamsItemList,
  IPropsExportFile,
  IPropsListJobRecapitulation,
  TParamsGetListWarehouse
} from 'src/types'

export const jobRecapitulationOnRequestGetList = async (params: IPropsListJobRecapitulation) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/job-recapitulation', {
    params: { ...params }
  })
}

export const jobRecapitulationOnRequestGetListWarehouse = async (params: TParamsGetListWarehouse) => {
  const { search, sites } = params

  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/master-warehouse/get-by-custom-id', {
    params: {
      ...(search ? { search } : {}),
      ...(sites ? { sites } : {})
    }
  })
}

export const jobRecapitulationOnRequestGetListItem = async (param: IPropParamsItemList) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/item/find-by-specific-name-or-code', {
    params: {
      ...(param.code ? { code: param.code } : {}),
      ...(param.name ? { name: param.name } : {}),
      ...(param.sites ? { sites: param.sites } : {})
    }
  })
}

export const jobRecapitulationOnRequestExportFile = async (params: IPropsExportFile) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/report/job-recapitulation/download', {
    params,
    responseType: 'blob'
  })
}

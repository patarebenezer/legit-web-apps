import { useQuery } from '@tanstack/react-query'
import { orderBy } from 'lodash'
import * as services from 'src/service'

import type { IApiListModuleResponse, IListModule } from 'src/types'

const SUBMODULE_WITH_REASON_LIST = [
  'MISC_IN',
  'MISC_OUT',
  'SALES_OUT',
  'GOODS_RECEIVE',
  'TRANSFER_IN',
  'TRANSFER_OUT',
  'TVTI',
  'TVRI'
]

const filterModules = (response: IApiListModuleResponse): IApiListModuleResponse => {
  const { data: masterModules } = response
  const sortedMasterModules = orderBy(masterModules, ['code'], ['asc']).map(masterModule => ({
    ...masterModule,
    subModules: orderBy(
      masterModule.subModules.map(subModule => ({
        ...subModule,
        name: subModule.code === 'SALES_OUT' ? 'Sales Order Out' : subModule.name
      })),
      ['code'],
      ['asc']
    )
  }))
  const result: IApiListModuleResponse = {
    data: []
  }

  for (const masterModule of sortedMasterModules) {
    let tempObj = null
    for (const subModule of masterModule.subModules) {
      if (!SUBMODULE_WITH_REASON_LIST.includes(subModule.code)) {
        continue
      }
      if (!tempObj) {
        tempObj = { ...masterModule, subModules: [] as IListModule[] }
      }
      tempObj.subModules.push(subModule)
    }
    if (tempObj) result.data.push(tempObj)
  }

  return result
}

const useGetListModule = () => {
  const data = useQuery<IApiListModuleResponse>(['reason-list-module'], async () => {
    const response = await services.reasonOnRequestGetListModule()
    if (!response) return Promise.reject('Error While Getting Modules')
    return response.data
  })

  return data
}

export default useGetListModule

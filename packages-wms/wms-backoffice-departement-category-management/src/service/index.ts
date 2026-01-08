import * as utils from '@backoffice/utils'
import { IPropsAddEditDepartement, IPropsDepartement } from 'src/types'

export const departementOnrequestGetList = async (params: IPropsDepartement) => {
  return await utils.HttpClient.get('/api/outlet/v1/gripforce/department', {
    params: {
      pageSize: params.pageSize,
      pageIndex: params.pageIndex,
      ...(params.code ? { code: params.code } : {}),
      ...(params.name ? { name: params.name } : {}),
      ...(params.description ? { description: params.description } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const departementOnrequestAdd = async (params: IPropsAddEditDepartement) => {
  return await utils.HttpClient.post('/api/outlet/v1/gripforce/department', params)
}

export const departementOnrequestDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/outlet/v1/gripforce/department/${id}`)
}

export const departementOnrequestUpdate = async (params: IPropsAddEditDepartement, id: string) => {
  return await utils.HttpClient.put(`/api/outlet/v1/gripforce/department/${id}`, params)
}

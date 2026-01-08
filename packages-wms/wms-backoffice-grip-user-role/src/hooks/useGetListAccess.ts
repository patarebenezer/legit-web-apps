import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IApiAccessListResponse } from 'src/types'

const useGetListAccess = () => {
  const data = useQuery<IApiAccessListResponse>(['wms-user-role-list-access'], async () => {
    const response = await services.userRoleOnrequestGetListAccess()
    if (!response) return Promise.reject('An error occurred while getting access list')
    return response.data
  })

  return data
}

export default useGetListAccess

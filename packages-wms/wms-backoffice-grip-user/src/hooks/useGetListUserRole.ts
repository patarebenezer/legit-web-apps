import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

import type { IApiRoleListResponse } from 'src/types'

const useGetListUserRoleWms = () => {
  const data = useQuery<IApiRoleListResponse>(['userwms-list-user-role'], async () => {
    const response = await services.userOnRequestGetRoleList()
    if (!response) return Promise.reject('An error occurred while getting role list')
    return response.data
  })

  return data
}

export default useGetListUserRoleWms

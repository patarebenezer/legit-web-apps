import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IApiDetailUserRoleResponse } from 'src/types'

type IProps = {
  userRoleId: string
}

const useGetDetailUserRole = (props: IProps) => {
  const { userRoleId } = props

  const data = useQuery<IApiDetailUserRoleResponse>(
    ['wms-user-role-detail', userRoleId],
    async () => {
      const response = await services.userRoleOnrequestDetail(userRoleId)
      if (!response) return Promise.reject('An error occurred while getting role detail')
      return response.data
    },
    {
      enabled: Boolean(userRoleId),
      cacheTime: 0
    }
  )

  return data
}

export default useGetDetailUserRole

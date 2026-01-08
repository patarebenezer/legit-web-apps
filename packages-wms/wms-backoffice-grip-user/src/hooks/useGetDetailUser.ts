import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

import type { IApiDetailUserResponse } from 'src/types'

type IProps = {
  id: string
}

const useGetDetailMembership = (props: IProps) => {
  const { id } = props

  const data = useQuery<IApiDetailUserResponse>(
    ['user-wms-detail', id],
    async () => {
      const response = await services.userOnRequestGetDetail(id)
      if (!response) return Promise.reject('An error occurred when getting user detail')
      return response.data
    },
    {
      enabled: id !== '-99',
      cacheTime: 0
    }
  )

  return data
}

export default useGetDetailMembership

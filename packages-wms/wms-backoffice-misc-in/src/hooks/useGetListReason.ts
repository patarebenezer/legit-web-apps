import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiReasonResponse } from '../types'

const useGetListReason = () => {
  const data = useQuery<IApiReasonResponse>(
    ['misc-in-list-reason'],
    async () => {
      const response = await services.miscInOnRequestGetListReason()
      if (!response) return Promise.reject('Error While Getting Reasons')
      return response.data
    },
    {
      cacheTime: 0
    }
  )

  return data
}

export default useGetListReason

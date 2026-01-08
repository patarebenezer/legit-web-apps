import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IApiReasonResponse } from 'src/types'

const useGetListReason = () => {
  const data = useQuery<IApiReasonResponse>(['sales-out-list-reason'], async () => {
    const response = await services.getReasonList()
    if (!response) return Promise.reject('Error While Getting Reasons')
    return response.data
  })

  return data
}

export default useGetListReason

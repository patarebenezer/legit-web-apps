import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiReasonResponse } from '../types'

const useGetListReason = () => {
  const data = useQuery<IApiReasonResponse>(['transfer-in-list-reason'], async () => {
    const response = await services.transferInOnRequestGetListReason()
    if (!response) return Promise.reject('Error While Getting Reasons')
    return response.data
  })

  return data
}

export default useGetListReason

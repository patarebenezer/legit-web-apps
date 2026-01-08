import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiReasonResponse } from '../types'

const useGetListReason = () => {
  const data = useQuery<IApiReasonResponse>(['misc-out-list-reason'], async () => {
    const response = await services.miscOutOnRequestGetListReason()
    if (!response) return Promise.reject('Error While Getting Reasons')
    return response.data
  })

  return data
}

export default useGetListReason

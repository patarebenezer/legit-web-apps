import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailJobPickListResponse } from '../types'

type IProps = {
  jobPickListId: string
  jobPickListUserId: string
  jobOrderIds: string[]
}

const useGetDetailJobPickList = (params: IProps) => {
  const { jobPickListId, jobPickListUserId, jobOrderIds } = params

  const data = useQuery<IApiDetailJobPickListResponse>(
    ['job-pick-list-detail', jobPickListId, jobPickListUserId, jobOrderIds],
    async () => {
      const { data: axiosData } = await services.jobPickListOnRequestGetDetail(params)
      return axiosData
    },
    {
      enabled: Boolean(jobPickListId),
      cacheTime: 0
    }
  )

  return data
}

export default useGetDetailJobPickList

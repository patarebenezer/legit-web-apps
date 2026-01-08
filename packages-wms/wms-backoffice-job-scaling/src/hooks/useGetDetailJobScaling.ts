import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailJobScalingResponse } from '../types'

type IProps = {
  jobOrderId: string
}

const useGetDetailJobScaling = (params: IProps) => {
  const { jobOrderId } = params

  const data = useQuery<IApiDetailJobScalingResponse>(
    ['job-scaling-list-detail', jobOrderId],
    async () => {
      const { data: axiosData } = await services.jobScalingOnRequestGetDetail(jobOrderId)
      return axiosData
    },
    { enabled: Boolean(jobOrderId) }
  )

  return data
}

export default useGetDetailJobScaling

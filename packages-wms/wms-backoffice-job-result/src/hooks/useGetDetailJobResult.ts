import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailJobResultResponse } from '../types'

type IProps = {
  jobScalingId: string
}

const useGetDetailJobResult = (params: IProps) => {
  const { jobScalingId } = params

  const data = useQuery<IApiDetailJobResultResponse>(
    ['job-result-list-detail', jobScalingId],
    async () => {
      const { data: axiosData } = await services.jobResultOnRequestDetail(jobScalingId)
      return axiosData
    },
    { enabled: Boolean(jobScalingId) }
  )

  return data
}

export default useGetDetailJobResult

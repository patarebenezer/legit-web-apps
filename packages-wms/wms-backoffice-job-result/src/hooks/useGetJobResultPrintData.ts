import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiPrintJobResultResponse } from '../types'

type IProps = {
  jobResultId: string
}

const useGetJobResultPrintData = (params: IProps) => {
  const { jobResultId } = params

  const data = useQuery<IApiPrintJobResultResponse>(
    ['job-result-print-detail', jobResultId],
    async () => {
      const { data: axiosData } = await services.jobResultOnRequestPrint(jobResultId)
      return axiosData
    },
    { enabled: Boolean(jobResultId) }
  )

  return data
}

export default useGetJobResultPrintData

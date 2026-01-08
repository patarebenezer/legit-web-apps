import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

type IProps = {
  analyzeId: string
}

const useRetryGetDetailAnalyzeById = () => {
  const data = useMutation(async (params: IProps) => {
    const response = await services.demandPlannerOnRequestRetryGetAnalyzeDetailById(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while fetching analyze detail')
    }
    return response.data
  })
  return data
}

export default useRetryGetDetailAnalyzeById

import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

const useSaveAnalyzeAdjustment = () => {
  const data = useMutation(async (id: string) => {
    const response = await services.demandPlannerOnRequestSaveAnalyzeAdjustment(id)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred while saving analyze adjustment')
    }
    return response.data
  })
  return data
}

export default useSaveAnalyzeAdjustment

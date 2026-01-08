import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const useGetGeneralQuestion = () => {
  const data = useMutation(['get-general-question'], (params: ServiceType.IParamsGetGeneralQuestion) => {
    return services.getGeneralQuestion(params)
  })
  return data
}

export default useGetGeneralQuestion

import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const useGetGuestQuestion = () => {
  const data = useMutation(['get-guest-question'], (params: ServiceType.IParamsGetGuestQuestion) => {
    return services.getGuestQuestion(params)
  })
  return data
}

export default useGetGuestQuestion

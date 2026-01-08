import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const usePostGuestCustomerResponse = () => {
  const data = useMutation(['post-general-answer'], (params: ServiceType.IParamsGeneralAnswer) => {
    return services.postGeneralAnswer(params)
  })
  return data
}

export default usePostGuestCustomerResponse

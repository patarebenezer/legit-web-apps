import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const usePostGuestCustomerResponse = () => {
  const data = useMutation(['post-general-all-answer'], (params: ServiceType.IParamsGeneralAllAnswer) => {
    return services.postGeneralAllAnswer(params)
  })
  return data
}

export default usePostGuestCustomerResponse

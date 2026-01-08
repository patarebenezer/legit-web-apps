import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const usePostSendOTP = () => {
  const data = useMutation(['send-otp'], (params: ServiceType.IParamsOTP) => {
    return services.postOTP(params)
  })
  return data
}

export default usePostSendOTP

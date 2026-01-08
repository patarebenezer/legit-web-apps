import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const usePostRegister = () => {
  const data = useMutation(['register'], (params: ServiceType.IParamsRegister) => {
    return services.postRegister(params)
  })
  return data
}

export default usePostRegister

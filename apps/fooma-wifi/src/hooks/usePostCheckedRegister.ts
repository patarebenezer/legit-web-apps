import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const usePostCheckedRegister = () => {
  const data = useMutation(['checked-register'], (params: ServiceType.IParamsCheckedRegister) => {
    return services.postCheckedRegister(params)
  })
  return data
}

export default usePostCheckedRegister

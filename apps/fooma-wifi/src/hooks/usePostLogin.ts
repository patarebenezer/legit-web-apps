import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'
import * as ServiceType from '@/services/types'

const usePostLogin = () => {
  const data = useMutation(['login'], (params: ServiceType.IParamsLogin) => {
    return services.postLogin(params)
  })
  return data
}

export default usePostLogin

import { useMutation } from '@tanstack/react-query'
import * as services from '@/services'

const useGetCountryCodes = () => {
  return useMutation(['get-country-codes'], () => {
    return services.getCountryCodes()
  })
}

export default useGetCountryCodes

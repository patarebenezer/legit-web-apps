import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetCountryCodes = () => {
  return useMutation(['get-country-codes'], () => {
    return services.getCountryCodes()
  })
}

export default useGetCountryCodes

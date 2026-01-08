import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useGetPotencyCoin = () => {
  const data = useMutation(['get-potency-coin'], (params: { cartId: string }) => {
    return services.getPotencyCoin(params)
  })

  return data
}

export default useGetPotencyCoin

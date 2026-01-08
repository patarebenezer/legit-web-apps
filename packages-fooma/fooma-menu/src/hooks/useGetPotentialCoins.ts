import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useGetPotentialCoins = (props: any) => {
  const data = useQuery(
    ['get-potential-coins'],
    () => {
      return services.getPotentialCoins(props)
    },
    {
      enabled: props?.enabled
    }
  )

  return data
}

export default useGetPotentialCoins

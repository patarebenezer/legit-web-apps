import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPayloadGetSummaryPotentialCoins } from '../types'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */

const useGetSummaryPotentialCoins = () => {
  const data = useMutation(['get-summary-potential-coins'], (props: IPayloadGetSummaryPotentialCoins) => {
    return services.getSummaryPotentialCoins(props)
  })

  return data
}

export default useGetSummaryPotentialCoins

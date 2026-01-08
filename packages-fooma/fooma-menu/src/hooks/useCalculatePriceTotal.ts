import { useMutation } from '@tanstack/react-query'
import { IPayloadGetCalculatePriceTotal } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useCalculatePriceTotal = () => {
  return useMutation(['get-calculate-price-total'], (props: IPayloadGetCalculatePriceTotal) => {
    return services.getCalculatePriceTotal(props)
  })
}

export default useCalculatePriceTotal

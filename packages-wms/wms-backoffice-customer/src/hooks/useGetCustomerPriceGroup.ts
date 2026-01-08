import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiListPriceGroup } from 'src/types'

const useGetCustomerPriceGroup = () => {
  const data = useQuery<IApiListPriceGroup>(['customer-price-group'], async () => {
    return await services.customerPriceGroup()
  })
  return data
}

export default useGetCustomerPriceGroup

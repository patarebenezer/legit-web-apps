import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetPaymentMethodType = () => {
  const data = useQuery(
    ['payment-method-type'],
    async () => {
      const { data: axiosData } = await services.onGetPaymentMethodType()
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetPaymentMethodType

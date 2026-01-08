import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

const useGetPaymentMethodExternalCode = () => {
  const data = useQuery(
    ['payment-method-external-code'],
    async () => {
      const { data: axiosData } = await services.onGetPaymentMethodExternalCode()
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetPaymentMethodExternalCode

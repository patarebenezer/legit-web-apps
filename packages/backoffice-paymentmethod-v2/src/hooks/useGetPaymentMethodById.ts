import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  paymentMethodId: string
}

const useGetPaymentMethodById = (props: IProps) => {
  const { paymentMethodId } = props

  const data = useQuery(
    [paymentMethodId],
    async () => {
      const filter = {
        id: paymentMethodId
      }

      const { data: axiosData } = await services.onGetDetailPaymentMethod(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetPaymentMethodById

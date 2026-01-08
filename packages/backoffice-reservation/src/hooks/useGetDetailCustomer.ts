import { useQuery } from '@tanstack/react-query'
import { IPropsDetail } from 'src/types'
import * as services from '../service/index'

const useGetDetailCustomer = (props: IPropsDetail) => {
  const { customerId } = props

  const data = useQuery(
    ['customer-reservation-detail', customerId],
    async () => {
      return await services.reservationOnRequestDetailCustomer({ customerId })
    },
    {
      enabled: Boolean(customerId)
    }
  )
  return data
}

export default useGetDetailCustomer

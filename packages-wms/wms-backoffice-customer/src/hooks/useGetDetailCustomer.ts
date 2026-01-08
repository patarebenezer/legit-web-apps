import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailCustomerResponse } from 'src/types'

type IProps = {
  customerId: string
}

const useGetDetailCustomer = (props: IProps) => {
  const { customerId } = props

  const data = useQuery<IApiDetailCustomerResponse>(
    ['customer-detail', customerId], // format brand-table-data it namaModule-table-listData
    async () => {
      return await services.customerOnrequestDetail(customerId)
    },
    {
      enabled: customerId !== '-99',
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailCustomer

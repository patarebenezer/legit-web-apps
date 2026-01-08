import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'

interface IProps {
  newDate: any
  cartId: any
}

const useGetListTable = (props: IProps) => {
  const { newDate, cartId } = props

  const data = useQuery<IApiResponse>(
    ['transaction-list-table-data', newDate.startDate, newDate.endDate, cartId],
    async () => {
      const filter = {
        limit: 10,
        orderBy: 'createdAt',
        cartId: cartId,
        pageIndex: 0,
        search: '',
        sortBy: 'asc',
        startEnd: newDate.endDate ? newDate.endDate : null,
        startPeriod: newDate.startDate ? newDate.startDate : null
      }

      const { data: axiosData } = await services.transactionOnrequestGetList(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false,
      enabled: cartId !== undefined || cartId !== '-99'
    }
  )
  return data
}

export default useGetListTable

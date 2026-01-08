import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
import { IPropsOrderDetail } from '../types'

interface IProps {
  orderID: string | null
  paginationOrderList: PaginationState
}

const useGetOrderList = (props: IProps) => {
  const { orderID, paginationOrderList } = props

  const data = useQuery(
    ['sales-recap-order-detail', orderID, paginationOrderList.pageSize, paginationOrderList.pageIndex],
    async () => {
      const filter: IPropsOrderDetail = {
        orderId: orderID,
        pageSize: paginationOrderList.pageSize,
        pageIndex: paginationOrderList.pageIndex
      }

      return await services.salesOnrequestGetOrderDetail(filter)
    },
    {
      enabled: Boolean(orderID),
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetOrderList

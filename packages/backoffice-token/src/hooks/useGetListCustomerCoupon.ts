import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiCustomerCouponResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  id: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListCustomerCoupon = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, id } = props

  const data = useQuery<IApiCustomerCouponResponse>(
    [
      'customer-coupon-list-table-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting
    ],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        search: globalFilter?.length > 3 ? globalFilter : '',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.customerCouponListOnrequestGetList(id, filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCustomerCoupon

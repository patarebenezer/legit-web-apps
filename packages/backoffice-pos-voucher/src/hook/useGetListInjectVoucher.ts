import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  id: string
}

const useGetListInjectVoucher = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, id } = props

  const data = useQuery(
    [
      'inject-voucher-pos-voucher-list-table-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting
    ],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        sortBy: 'desc'
      }

      const { data: axiosData } = await services.posVoucherOnRequestListInjectVoucher(id, filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListInjectVoucher

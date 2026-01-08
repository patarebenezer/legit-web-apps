import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiCoinsResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  id: string
}

const useGetListCoins = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, id } = props

  const data = useQuery<IApiCoinsResponse>(
    [
      'customer-list-table-data-transaction',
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
        search: globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.customerListOnrequestGetListCoins(filter, id)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListCoins

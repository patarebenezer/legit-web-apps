import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiTransactionResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  id: string
}

const useGetListTransaction = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, id } = props

  const data = useQuery<IApiTransactionResponse>(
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

      const { data: axiosData } = await services.customerListOnrequestGetListTransaction(filter, id)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTransaction

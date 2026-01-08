import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  newDate: any
}

const useGetListTableHistory = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, newDate } = props

  const data = useQuery<IApiResponse>(
    [
      'transaction-list-table-data-history',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      newDate.startDate,
      newDate.endDate
    ],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        search: globalFilter,
        isFetchCount: true,
        isFetchData: true,
        sortBy: 'desc',
        startEnd: newDate.endDate ? newDate.endDate : null,
        startPeriod: newDate.startDate ? newDate.startDate : null
      }

      const { data: axiosData } = await services.transactionOnrequestGetListHistory(filter)
      return axiosData
    },
    {
      refetchOnWindowFocus: false,
      enabled: Boolean(newDate.startDate) && Boolean(newDate.endDate)
    }
  )
  return data
}

export default useGetListTableHistory

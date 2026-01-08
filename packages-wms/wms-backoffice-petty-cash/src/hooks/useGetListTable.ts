/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import { getColumnValue } from 'src/utils'

/* Type Imports */
import type { IApiResponseList } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  sites?: string
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sites } = props

  const data = useQuery<IApiResponseList>(
    ['table-data-petty-cash', props],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        submitDateFrom: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'createdAt' })?.[0]?.toString(),
        submitDateTo: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'createdAt' })?.[1]?.toString(),
        warehouse: columnFilters.find(column => column.id === 'warehouse')?.value as string,
        reason: columnFilters.find(column => column.id === 'reason')?.value as string,
        code: columnFilters.find(column => column.id === 'code')?.value as string,
        amount: columnFilters.find(column => column.id === 'amount')?.value as number,
        sites
      }

      const { data: axiosData } = await services.getListTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

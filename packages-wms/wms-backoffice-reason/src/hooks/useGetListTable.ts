import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    ['reason-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'name',
        pageIndex: pagination.pageIndex,
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'name')?.desc ? 'asc' : 'desc',
        code: columnFilters.find(column => column.id === 'code')?.value as string,
        name: columnFilters.find(column => column.id === 'name')?.value as string
      }

      const { data: axiosData } = await services.reasonOnRequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

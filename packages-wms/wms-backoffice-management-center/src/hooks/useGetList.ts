import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetList = (props: IProps) => {
  const { columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    ['management-center-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'management_name',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'managementName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        managementCode: columnFilters.find(column => column.id === 'managementCode')?.value as string,
        managementName: columnFilters.find(column => column.id === 'managementName')?.value as string
      }

      const { data: axiosData } = await services.getManagementList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetList

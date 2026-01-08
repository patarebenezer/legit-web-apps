import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseList } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponseList>(
    ['table-data-sites', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'sites_name',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'sitesName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        sitesCode: columnFilters.find(column => column.id === 'sitesCode')?.value as string,
        sitesName: columnFilters.find(column => column.id === 'sitesName')?.value as string
      }

      const { data: axiosData } = await services.getListDataTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

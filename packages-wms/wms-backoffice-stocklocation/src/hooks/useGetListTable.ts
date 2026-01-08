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
    ['table-data-stock-location', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],

    async () => {
      const filter = {
        orderBy: 'warehouse_type_name',
        sortBy:
          sorting.length === 0 || !sorting.find(column => column.id === 'warehouseTypeName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        location: columnFilters.find(column => column.id === 'warehouseTypeLocation')?.value as string,
        name: columnFilters.find(column => column.id === 'warehouseTypeName')?.value as string
      }

      const { data: axiosData } = await services.stockLocationOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

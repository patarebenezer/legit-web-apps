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
    ['warehouse-persona-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'warehouse_persona_name',
        sortBy:
          sorting.length === 0 || !sorting.find(column => column.id === 'warehousePersonaName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        warehousePersonaCode: columnFilters.find(column => column.id === 'warehousePersonaCode')?.value as string,
        warehousePersonaName: columnFilters.find(column => column.id === 'warehousePersonaName')?.value as string
      }

      const { data: axiosData } = await services.getWarehousePersonaList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetList

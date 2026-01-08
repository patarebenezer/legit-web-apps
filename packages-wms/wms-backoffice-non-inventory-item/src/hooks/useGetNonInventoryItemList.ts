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
    ['table-data-non-inventory-item', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'name',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'name')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        code: columnFilters.find(column => column.id === 'code')?.value as string,
        name: columnFilters.find(column => column.id === 'name')?.value as string,
        unitOfMeasure: columnFilters.find(column => column.id === 'unitOfMeasure.name')?.value as string,
        productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
        unitCost: columnFilters.find(column => column.id === 'unitCost')?.value as string
      }

      const { data: axiosData } = await services.getListDataTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

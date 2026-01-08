import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IApiResponseList } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
  sites?: string
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting, sites } = props

  const data = useQuery<IApiResponseList>(
    [
      'table-data-inventory-adjustment-stock-variance',
      columnFilters,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      sites
    ],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        status: columnFilters.find(column => column.id === 'status')?.value as string,
        date: columnFilters.find(column => column.id === 'date')?.value as string,
        inventoryAdjustmentNumber: columnFilters.find(column => column.id === 'inventoryAdjustmentNumber')
          ?.value as string,
        warehouseName: columnFilters.find(column => column.id === 'warehouseName')?.value as string,
        type: columnFilters.find(column => column.id === 'type')?.value as string,
        sites,
        brand: columnFilters.find(column => column.id === 'brand')?.value as string
      }

      const { data: axiosData } = await services.getListDataTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

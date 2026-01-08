import * as services from 'src/service/index'
import { useQuery } from '@tanstack/react-query'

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
    ['table-data-inventory-adjustment', props],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        type: 'MONTHLY',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        status: columnFilters.find(column => column.id === 'status')?.value as string,
        date: columnFilters.find(column => column.id === 'date')?.value as string,
        inventoryAdjustmentNumber: columnFilters.find(column => column.id === 'inventoryAdjustmentNumber')
          ?.value as string,
        warehouseName: columnFilters.find(column => column.id === 'warehouseName')?.value as string,
        sites
      }

      const { data: axiosData } = await services.getListDataTable(filter)
      return axiosData
    },
    { keepPreviousData: true, cacheTime: 0 }
  )
  return data
}

export default useGetListTable

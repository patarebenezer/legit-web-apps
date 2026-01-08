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
    ['warehouse-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'master_warehouse_name',
        sortBy:
          sorting.length === 0 || !sorting.find(column => column.id === 'masterWarehouseName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        code: columnFilters.find(column => column.id === 'masterWarehouseCode')?.value as string,
        name: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
        address: columnFilters.find(column => column.id === 'masterWarehouseAddress')?.value as string,
        persona: columnFilters.find(column => column.id === 'persona')?.value as 'OUTLET' | 'WAREHOUSE',
        sitesCode: columnFilters.find(column => column.id === 'sitesCode')?.value as string,
        managementCode: columnFilters.find(column => column.id === 'managementCode')?.value as string,
        brandCode: columnFilters.find(column => column.id === 'brandCode')?.value as string
      }

      const { data: axiosData } = await services.warehouseOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

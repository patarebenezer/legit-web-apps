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
    ['product-code-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: ' masterProduct.productName',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'productName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
        productName: columnFilters.find(column => column.id === 'productName')?.value as string,
        warehouseName: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
        warehouseCode: columnFilters.find(column => column.id === 'masterWarehouseCode')?.value as string,
        unitOfMeasure: columnFilters.find(column => column.id === 'qtyUnit')?.value as string,
        averagePrice: columnFilters.find(column => column.id === 'averagePrice')?.value as number,
        currentSOH: columnFilters.find(column => column.id === 'currentSOH')?.value as number,
        parStock: columnFilters.find(column => column.id === 'parStock')?.value as number
      }
      const { data: axiosData } = await services.itemWarehouseOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

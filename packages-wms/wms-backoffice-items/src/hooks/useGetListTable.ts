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
    ['items-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'product_name',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'productName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        itemCode: columnFilters.find(column => column.id === 'itemCode')?.value as string,
        productName: columnFilters.find(column => column.id === 'productName')?.value as string,
        baseUnitOfMeasureValue: columnFilters.find(column => column.id === 'baseUnitOfMeasureValue')?.value as string,
        source: columnFilters.find(column => column.id === 'source')?.value as string,
        productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
        isActive: columnFilters.find(column => column.id === 'materialStatus')?.value as boolean,
        pOToleranceOver: columnFilters.find(column => column.id === 'pOToleranceOver')?.value as number,
        taxable: columnFilters.find(column => column.id === 'taxable')?.value as string
      }

      const { data: axiosData } = await services.itemsOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

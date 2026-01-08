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
    ['table-data-recipe', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'productName',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'productName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
        productName: columnFilters.find(column => column.id === 'productName')?.value as string,
        materialProductCode: columnFilters.find(column => column.id === 'materialProductCode')?.value as string,
        materialProductName: columnFilters.find(column => column.id === 'materialProductName')?.value as string,
        qtyUnit: columnFilters.find(column => column.id === 'qtyUnit')?.value as string,
        unitOfMeasure: columnFilters.find(column => column.id === 'unitOfMeasure')?.value as string,
        substituteProductCode: columnFilters.find(column => column.id === 'substituteProductCode')?.value as string,
        substituteSeq: columnFilters.find(column => column.id === 'substituteSeq')?.value as string,
        scrapFactor: columnFilters.find(column => column.id === 'scrapFactor')?.value as string,
        deductWarehouseTypeName: columnFilters.find(column => column.id === 'deductWarehouseTypeName')?.value as string,
        isBackflush: columnFilters.find(column => column.id === 'isBlackflush')?.value as string,
        yield: columnFilters.find(column => column.id === 'yield')?.value as string,
        yieldUom: columnFilters.find(column => column.id === 'yieldUom')?.value as string
      }

      const { data: axiosData } = await services.recipeOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

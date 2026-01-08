import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  productTable: string
}

const useGetVariantList = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, productTable } = props
  const data = useQuery<IApiDetailResponse>(
    ['variant-list-table-data', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        search: globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        productId: productTable
      }

      const { data: axiosData } = await services.productOnrequestVariantList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetVariantList

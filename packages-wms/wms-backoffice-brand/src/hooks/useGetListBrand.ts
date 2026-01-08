import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListBrand = (props: IProps) => {
  const { columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    ['brand-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'brand_name',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'brandName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        brandCode: columnFilters.find(column => column.id === 'brandCode')?.value as string,
        brandName: columnFilters.find(column => column.id === 'brandName')?.value as string,
        sitesCode: columnFilters.find(column => column.id === 'sitesCode')?.value as string
      }

      const { data: axiosData } = await services.getBrandList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListBrand

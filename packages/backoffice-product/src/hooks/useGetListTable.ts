import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    ['brand-table-data', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        name: '',
        brandId: null,
        brand: '',
        outletId: null,
        outlet: '',
        categoryId: null,
        category: '',
        isActive: null,
        longitude: null,
        latitude: null,
        search: globalFilter,
        limit: pagination.pageSize,
        offset: pagination.pageIndex
      }

      const { data: axiosData } = await services.productOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  id: string
  timeCategory: string
}

const useGetListMenuRecomendation = (props: IProps) => {
  const { timeCategory, columnFilters, globalFilter, pagination, sorting, id } = props

  const data = useQuery(
    [
      'customer-list-table-data-menu-recomendation',
      timeCategory,
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting
    ],
    async () => {
      const filter = {
        timeCategory,
        orderBy: 'createdAt',
        sortBy: 'desc',
        search: globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.customerListOnrequestGetListMenuRecomendation(filter, id)
      return axiosData
    },
    { keepPreviousData: true, retry: false }
  )
  return data
}

export default useGetListMenuRecomendation

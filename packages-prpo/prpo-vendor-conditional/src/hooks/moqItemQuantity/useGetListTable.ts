import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props
  const data = useQuery<any>(
    ['moq-Item-qty-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        PageNumber: pagination.pageIndex + 1,
        paged: true
      }

      const { data: axiosData } = await services.getListMoqItemQty(filter)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

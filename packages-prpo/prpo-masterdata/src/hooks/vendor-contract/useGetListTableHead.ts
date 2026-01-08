import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IListPrHead } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTableHead = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props

  const data = useQuery<any>(
    ['prHead-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1,
      }

      const { data: axiosData } = await services.prItemGetListHead(filter)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableHead

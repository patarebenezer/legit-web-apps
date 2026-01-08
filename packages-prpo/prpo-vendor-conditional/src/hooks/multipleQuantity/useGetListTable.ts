import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { IApiResponseMultipleQuantity } from 'src/types'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props
  const data = useQuery<IApiResponseMultipleQuantity>(
    ['multiply-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.multiplyGetListTable(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

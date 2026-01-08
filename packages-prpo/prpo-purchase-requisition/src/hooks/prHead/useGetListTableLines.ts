import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  id?: string
}

const useGetListTableLines = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, id } = props

  const data = useQuery<any>(
    [`prHead-list-${id}`, columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: false,
        PageNumber: pagination.pageIndex + 1,
        req_header_id: id,
        statusUser: 1
      }

      const { data: axiosData } = await services.prItemGetListLines(filter)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableLines

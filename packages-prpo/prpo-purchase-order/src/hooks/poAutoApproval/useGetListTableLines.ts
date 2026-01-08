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
    [`poline-autoapproval-list-${id}`, columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: false,
        PageNumber: pagination.pageIndex + 1,
        po_num: id
      }

      const { data: axiosData } = await services.poLineAutoApprovalList(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableLines

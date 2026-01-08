import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseApprovalHead } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  whseCode: string
  siteCode: string
  userId: string
  userRole: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, whseCode, siteCode, userId, userRole } = props

  const data = useQuery<IApiResponseApprovalHead>(
    [
      'approval-list',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      whseCode,
      siteCode,
      userId,
      userRole
    ],
    async () => {
      const filter = {
        whse_code: whseCode,
        site_code: siteCode,
        user_id: userId,
        user_role: userRole,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.approvalGetList(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

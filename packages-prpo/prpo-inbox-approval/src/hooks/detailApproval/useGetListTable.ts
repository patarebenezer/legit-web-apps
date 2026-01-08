import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseApproval } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  // whseCode: string
  // statuspurchasing: number
  // statususer: number
  userId: string
  stageApproval: string | undefined
  userRole: string
  requisitionId: any
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, requisitionId, userId, userRole, stageApproval } = props

  const data = useQuery<IApiResponseApproval>(
    [
      'approvalLineOutstanding-list',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      userId,
      userRole,
      stageApproval
    ],
    async () => {
      const filter = {
        user_id: userId,
        user_role: userRole,
        stage_approval: stageApproval,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.approvalOutstandingLineGetList(requisitionId, filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

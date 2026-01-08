import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponsePrReport } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  statusHead: string
  statusLinePurchasing: string
  statusLineUser: string
  releaseFrom: string
  releaseTo: string
  dueDateFrom: string
  dueDateTo: string
  whseCode: string
  reqNumDesc: string
}

const useGetListTable = (props: IProps) => {
  const {
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    statusHead,
    statusLinePurchasing,
    statusLineUser,
    releaseFrom,
    releaseTo,
    dueDateFrom,
    dueDateTo,
    whseCode,
    reqNumDesc
  } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IApiResponsePrReport>(
    [
      'prReport-list',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      statusHead,
      statusLinePurchasing,
      statusLineUser,
      releaseFrom,
      releaseTo,
      dueDateFrom,
      dueDateTo,
      whseCode,
      reqNumDesc
    ],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1,
        status_head: statusHead,
        status_lines_user: statusLineUser,
        status_lines_purchasing: statusLinePurchasing,
        release_from: releaseFrom,
        release_to: releaseTo,
        due_dateFrom: dueDateFrom,
        due_dateTo: dueDateTo,
        warehouse_code: whseCode,
        req_num_desc: reqNumDesc,
        site_code: userData?.user_whse?.default_site_code
      }

      const { data: axiosData } = await services.prReportGetList(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

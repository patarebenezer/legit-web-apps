import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
// import { IApiResponseRfqGenerateListExst } from '../../types'
import { useAppSelector } from 'prpo/src/hooks/useStore'

import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  reqId: any
  startLine: any
  endLine: any
}

const useGetRfqByPrHead = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, reqId, startLine, endLine } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    [
      'rfqGenerateLine-list',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      reqId,
      startLine,
      endLine
    ],
    async () => {
      if (reqId === 0 || startLine === 0 || endLine === 0) {
        return []
      } else {
        const filter = {
          PageSize: pagination.pageSize,
          site_code: userData.user_whse.default_site_code,
          user_id: userData.user_id,
          user_name: userData.user_name,
          user_role: userData.user_role,
          QuerySearch: globalFilter,
          paged: true,
          PageNumber: pagination.pageIndex + 1
        }

        const { data: axiosData } = await services.rfqGetLinesList(reqId, startLine, endLine, filter)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetRfqByPrHead

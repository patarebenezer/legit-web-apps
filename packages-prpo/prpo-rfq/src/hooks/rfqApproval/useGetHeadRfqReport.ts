import { useQuery } from '@tanstack/react-query'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import * as services from '../../service/index'

import type { PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetHeadRfqApprovalDetail = (props: IProps) => {
  const { globalFilter, pagination } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['rfqApprovalDetail', globalFilter, pagination?.pageIndex, pagination?.pageSize],
    async () => {
      const filter = {
        user_id: userData.user_id,
        user_role: userData.user_role,
        site_code: userData.user_whse.default_site_code,
        PageNumber: pagination?.pageIndex + 1,
        PageSize: pagination?.pageSize,
        QuerySearch: globalFilter,
        Paged: true
      }

      const { data: axiosData } = await services.rfqGetHeadReportApproval(filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetHeadRfqApprovalDetail

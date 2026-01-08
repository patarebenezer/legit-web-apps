import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponsePrHistory } from '../../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<IApiResponsePrHistory>(
    ['prHistory-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1,
        user_id: userData.user_id,
        username: userData.user_name,
        user_role: userData.user_role,
        whse_code: userData?.user_whse?.default_whse_code,
        site_code: userData?.user_whse?.default_site_code
      }

      const { data: axiosData } = await services.prHistoryGetList(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

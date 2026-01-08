import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTableHead = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    ['prHead-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1,
        // site_code: userData.user_whse.default_site_code,
        user_id: userData.user_id,
        user_name: userData.user_name,
        user_role: userData.user_role
      }

      const { data: axiosData } = await services.poItemGetListHead(filter, userData?.user_whse?.default_site_code)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableHead

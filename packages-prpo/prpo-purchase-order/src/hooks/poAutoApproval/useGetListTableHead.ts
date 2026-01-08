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
    ['pohead-autoapproval-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        site_code: userData?.user_whse?.default_site_code,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        PageNumber: pagination.pageIndex + 1,
        paged: true,
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }

      const { data: axiosData } = await services.poAutoApprovalList(filter)

      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableHead

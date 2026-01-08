import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  // whseCode: string
  // statuspurchasing: number
  // statususer: number
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    ['updatevendor-list', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        whse_code: userData.user_whse.default_whse_code,
        line_status_purchasing: 1,
        line_status_user: 3,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1,
        site_code: userData.user_whse.default_site_code,
        user_id: userData.user_id,
        user_name: userData.user_name,
        user_role: userData.user_role
      }

      const { data: axiosData } = await services.updateVendorGetList(filter)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

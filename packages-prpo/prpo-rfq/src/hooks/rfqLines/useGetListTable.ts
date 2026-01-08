import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  rfq_num: any
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, rfq_num } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    [
      `rfqLines-list${rfq_num}`,
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      rfq_num
    ],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: false,
        // site_code: userData.user_whse.default_site_code,
        PageNumber: pagination.pageIndex + 1,
        user_id: userData.user_id,
        user_name: userData.user_name,
        user_role: userData.user_role
      }
      const paramUrl = {
        site_code: userData.user_whse.default_site_code,
        rfq_num
      }
      if (rfq_num != 'default') {
        const { data: axiosData } = await services.linesGetList(filter, paramUrl)
        return axiosData.result
      } else {
        return []
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

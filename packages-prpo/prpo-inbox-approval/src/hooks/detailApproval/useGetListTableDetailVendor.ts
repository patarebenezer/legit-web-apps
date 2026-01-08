import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useSelector } from 'react-redux'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  // uploadFrom: string
  // uploadTo: string
  // whseCode: string
  // statuspurchasing: number
  requisitionId: any
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTableDetailVendor = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, requisitionId } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const data = useQuery<any>(
    [
      `updatevendor-detail-list-${requisitionId}`,
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      requisitionId
    ],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1,
        statusPurchasing: 1,
        statusUser: 3,
        user_id: userData.user_id,
        username: userData.user_name,
        user_role: userData.user_role
      }

      const { data: axiosData } = await services.updateVendorDetailGetList(requisitionId, filter)

      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableDetailVendor

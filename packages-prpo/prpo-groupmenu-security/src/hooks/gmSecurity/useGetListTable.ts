import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import { IApiResponseGMSecurity } from '../../types'
import type { ColumnFiltersState, SortingState } from '@tanstack/react-table'

interface IProps {
  roleId: string
  pageId: number
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  // pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { roleId, pageId, columnFilters, globalFilter, sorting } = props

  const data = useQuery<IApiResponseGMSecurity>(
    [
      'groupmenu-security',
      roleId,
      pageId,
      columnFilters,
      globalFilter,
      // pagination.pageIndex,
      // pagination.pageSize,
      sorting
    ],
    async () => {
      let axiosData: any
      if (roleId !== '0' && pageId !== 0) {
        const filter = {
          // PageNumber: pagination.pageIndex + 1,
          // PageSize: pagination.pageSize,
          paged: false,
          QuerySearch: globalFilter
        }
        axiosData = await services.mdGMSecurityGetList(roleId, pageId, filter)
      }

      return axiosData.data
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

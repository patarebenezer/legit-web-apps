import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  roleId: string
  userEmail: string
}

const useGetListTableReceive = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, roleId, userEmail } = props

  const data = useQuery<any>(
    [
      'disbursement-table-data-receive',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      roleId,
      userEmail
    ],
    async () => {
      const filter = {
        filter: globalFilter,
        CurrentPage: pagination.pageIndex + 1,
        MaxRows: pagination.pageSize,
        roleid: roleId,
        useremail: userEmail
      }
      const { data: axiosData } = await services.getReceivedDisbursement(filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTableReceive

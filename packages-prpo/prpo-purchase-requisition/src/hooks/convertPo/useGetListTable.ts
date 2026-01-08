import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  reqNum: any
  startingLine: any
  endLine: any
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, reqNum, startingLine, endLine } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const data = useQuery<any>(
    [
      'prHead-list',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      reqNum,
      startingLine,
      endLine
    ],
    async () => {
      const filter = {
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1,
        user_id: userData?.user_id,
        username: userData?.user_name,
        userfullname: userData?.user_fullname,
        useremail: userData?.user_email,
        user_role: userData?.user_role
      }

      if (reqNum === 0 || startingLine === 0 || endLine === 0) {
        return []
      } else {
        const { data: axiosData } = await services.prReqApprovedGetListTable(filter, reqNum, startingLine, endLine)
        return axiosData.result
      }
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

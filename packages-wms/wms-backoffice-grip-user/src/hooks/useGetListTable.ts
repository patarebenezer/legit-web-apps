import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props

  const data = useQuery(
    ['member-list-table-data', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        search: globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        userFullName: columnFilters.find(column => column.id === 'userFullName')?.value as string,
        userCode: columnFilters.find(column => column.id === 'userCode')?.value as string,
        roleId: columnFilters.find(column => column.id === 'roleName')?.value as number,
        warehouse: columnFilters.find(column => column.id === 'warehouseCode')?.value as string,
        status: columnFilters.find(column => column.id === 'status')?.value as string
      }
      const { data: axiosData } = await services.userOnRequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

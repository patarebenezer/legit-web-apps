import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseLListTable } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponseLListTable>(
    ['rack-management-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        warehouseName: columnFilters.find(column => column.id === 'warehouseName')?.value as string,
        location: columnFilters.find(column => column.id === 'location')?.value as string,
        storage: columnFilters.find(column => column.id === 'storage')?.value as string,
        capacity: columnFilters.find(column => column.id === 'capacity')?.value as string,
        rack: columnFilters.find(column => column.id === 'rack')?.value as string
      }

      const { data: axiosData } = await services.getListTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

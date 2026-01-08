import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
  sites?: string
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting, sites } = props

  const data = useQuery<IApiResponse>(
    [
      'inhouse-transfer-request-list-table-data',
      columnFilters,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      sites
    ],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        code: columnFilters.find(column => column.id === 'transferInhouseCode')?.value as string,
        status: columnFilters.find(column => column.id === 'status')?.value as string,
        warehouseFrom: columnFilters.find(column => column.id === 'warehouseLocationFromName')?.value as string,
        warehouseName: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
        transferDate: columnFilters.find(column => column.id === 'transferDate')?.value as string,
        warehouseTo: columnFilters.find(column => column.id === 'warehouseLocationToName')?.value as string,
        sites
      }

      const { data: axiosData } = await services.inHousetransferRequestOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

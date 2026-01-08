/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import { getColumnValue } from 'src/utils'

/* Type Imports */
import type { IApiResponse } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  sites?: string
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sites } = props

  const data = useQuery<IApiResponse>(
    ['misc-out-list-table-data', props],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        mistOutNumber: columnFilters.find(column => column.id === 'mistOutNumber')?.value as string,
        masterWarehouseName: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
        createdDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'createdDate' })?.[0],
        createdDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'createdDate' })?.[1],
        itemCode: columnFilters.find(column => column.id === 'itemCode')?.value as string,
        itemName: columnFilters.find(column => column.id === 'itemName')?.value as string,
        expiredDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'expiredDate' })?.[0],
        expiredDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'expiredDate' })?.[1],
        uOM: columnFilters.find(column => column.id === 'uOM')?.value as string,
        qty: columnFilters.find(column => column.id === 'qty')?.value as string,
        sites
      }

      const { data: axiosData } = await services.getMiscOutListTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

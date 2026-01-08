/* Third Party Imports */
import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import { getColumnValue } from 'src/utils'

/* Type Imports */
import type { IApiResponseList } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  sites?: string
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sites } = props

  const data = useQuery<IApiResponseList>(
    ['table-data-sales-order', props],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        deliveryDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[0],
        deliveryDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[1],
        salesOrderOutStatus: columnFilters.find(column => column.id === 'salesOrderOutStatus')?.value as string,
        customerCode: columnFilters.find(column => column.id === 'customerCode')?.value as string,
        customerName: columnFilters.find(column => column.id === 'customerName')?.value as string,
        masterWarehouseName: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
        purchaseOrderNumber: columnFilters.find(column => column.id === 'purchaseOrderNumber')?.value as string,
        salesOrderNumber: columnFilters.find(column => column.id === 'salesOrderNumber')?.value as string,
        shippingTrackingNumber: columnFilters.find(column => column.id === 'shippingTrackingNumber')?.value as string,
        sites
      }

      const { data: axiosData } = await services.getListDataTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

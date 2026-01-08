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
    ['wms-good-receive-list-table-data', props],
    async () => {
      const filter = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        sortBy: 'desc',
        purchaseOrderCode: columnFilters.find(column => column.id === 'purchaseOrderCode')?.value as string,
        goodsReceiveCode: columnFilters.find(column => column.id === 'goodsReceiveCode')?.value as string,
        deliveryDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[0],
        deliveryDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[1],
        originMasterWarehouseName: columnFilters.find(column => column.id === 'originMasterWarehouseName')
          ?.value as string,
        supplierName: columnFilters.find(column => column.id === 'supplierName')?.value as string,
        notes: columnFilters.find(column => column.id === 'notes')?.value as string,
        status: columnFilters.find(column => column.id === 'purchaseOrderStatus')?.value as string,
        sites
      }

      const { data: axiosData } = await services.goodsReceiveOnRequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

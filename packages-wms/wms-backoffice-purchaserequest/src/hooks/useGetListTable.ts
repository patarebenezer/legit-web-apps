import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import { getColumnValue } from 'src/utils'

/* Type Imports */
import type { IApiResponse } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    ['table-data-purchase-request', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        additionalInfo: columnFilters.find(column => column.id === 'additionalInfo')?.value as string,
        masterWarehouseName: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
        originMasterWarehouseName: columnFilters.find(column => column.id === 'originMasterWarehouseName')
          ?.value as string,
        purchaseRequestCode: columnFilters.find(column => column.id === 'purchaseRequestCode')?.value as string,
        requiredDate: columnFilters.find(column => column.id === 'requiredDate')?.value as string,
        purchaseRequestDateStart: getColumnValue<(Date | undefined)[]>({
          columnFilters,
          columnId: 'purchaseRequestDate'
        })?.[0],
        purchaseRequestDateEnd: getColumnValue<(Date | undefined)[]>({
          columnFilters,
          columnId: 'purchaseRequestDate'
        })?.[1],
        requiredDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'requiredDate' })?.[0],
        requiredDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'requiredDate' })?.[1],
        purchaseRequestStatus: columnFilters.find(column => column.id === 'purchaseRequestStatus')?.value as string
      }

      const { data: axiosData } = await services.purchasaeOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

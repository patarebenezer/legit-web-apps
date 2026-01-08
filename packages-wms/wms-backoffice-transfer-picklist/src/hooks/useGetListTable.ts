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
    ['transferPicklist-list-table-data', props],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        deliveryDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[0],
        deliveryDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[1],
        destinationMasterWarehouseName: columnFilters.find(column => column.id === 'destinationMasterWarehouseName')
          ?.value as string,
        originMasterWarehouseName: columnFilters.find(column => column.id === 'originMasterWarehouseName')
          ?.value as string,
        notes: columnFilters.find(column => column.id === 'notes')?.value as string,
        transferRequestCode: columnFilters.find(column => column.id === 'transferRequestCode')?.value as string,
        transferRequestStatus: columnFilters.find(column => column.id === 'transferRequestStatus')?.value as string,
        sites
      }

      const { data: axiosData } = await services.transferPicklistOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

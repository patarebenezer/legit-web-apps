import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
import { getColumnValue } from 'src/utils'

/* Type Imports */
import type { IApiResponse, IListSite } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  site?: IListSite | null
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting, site } = props

  const data = useQuery<IApiResponse>(
    ['transferOut-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting, site || {}],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        originMasterWarehouseName: columnFilters.find(column => column.id === 'originMasterWarehouseName')
          ?.value as string,
        destinationMasterWarehouseName: columnFilters.find(column => column.id === 'destinationMasterWarehouseName')
          ?.value as string,
        transferRequestStatus: columnFilters.find(column => column.id === 'transferOutStatus')?.value as string,
        transferRequestCode: columnFilters.find(column => column.id === 'transferRequestCode')?.value as string,
        transferOutCode: columnFilters.find(column => column.id === 'transferOutCode')?.value as string,
        notes: columnFilters.find(column => column.id === 'notes')?.value as string,
        deliveryDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[0],
        deliveryDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[1],
        sites: site?.sitesCode
      }

      const { data: axiosData } = await services.transferOutOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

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
    ['wms-transfer-investigate-list-table-data', props],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        deliveryDate: columnFilters.find(column => column.id === 'deliveryDate')?.value as string,
        destination: columnFilters.find(column => column.id === 'destination')?.value as string,
        origin: columnFilters.find(column => column.id === 'origin')?.value as string,
        transferInvestigateCode: columnFilters.find(column => column.id === 'transferInvestigateCode')?.value as string,
        remarks: columnFilters.find(column => column.id === 'remarks')?.value as string,
        status: columnFilters.find(column => column.id === 'status')?.value as string,
        transferOutCode: columnFilters.find(column => column.id === 'transferOutCode')?.value as string,
        transferRequestCode: columnFilters.find(column => column.id === 'transferRequestCode')?.value as string,
        sites
      }

      const { data: axiosData } = await services.getListTable(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

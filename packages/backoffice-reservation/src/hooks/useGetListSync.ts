import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
  paramsBrand: number | null
  paramsOutlet: string | null
  selectedDate: any
}

const useGetListSync = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, paramsBrand, paramsOutlet, selectedDate } = props
  const shouldFetchData = Boolean(paramsBrand) && Boolean(paramsOutlet) && Boolean(selectedDate)

  const data = useQuery<IApiResponse>(
    [
      'reservation-list-table-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      selectedDate,
      paramsBrand,
      paramsOutlet
    ],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        search: globalFilter,
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        reservationDate: selectedDate,
        brandId: paramsBrand,
        outletId: paramsOutlet
      }
      const { data: axiosData } = await services.reservationOnrequestGetListSync(filter)
      return axiosData
    },
    {
      enabled: shouldFetchData
    }
  )
  return data
}

export default useGetListSync

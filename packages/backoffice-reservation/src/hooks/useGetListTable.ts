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
  dataTable: any
  isSync: boolean
}

const useGetListTable = (props: IProps) => {
  const {
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    paramsBrand,
    paramsOutlet,
    selectedDate,
    dataTable,
    isSync
  } = props
  const shouldFetchData = Boolean(paramsBrand) && Boolean(paramsOutlet) && Boolean(selectedDate) && isSync === true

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
      paramsOutlet,
      dataTable,
      isSync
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
      if (dataTable === '1') {
        const { data: axiosData } = await services.reservationOnrequestGetList(filter)
        return axiosData
      } else if (dataTable === '2') {
        const { data: axiosData } = await services.reservationOnrequestGetListWaitlist(filter)
        return axiosData
      } else if (dataTable === '3') {
        const { data: axiosData } = await services.reservationOnrequestGetListFinish(filter)
        return axiosData
      }
    },
    {
      enabled: shouldFetchData
    }
  )
  return data
}

export default useGetListTable

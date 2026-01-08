import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse, IPropsListOutlet } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  globalFilter: string
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    ['table-data', columnFilters, globalFilter, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter: IPropsListOutlet = {
        outletName: '',
        brandName: '',
        brandGroup: '',
        city: '',
        search: globalFilter,
        limit: pagination.pageSize,
        offset: pagination.pageIndex
      }

      const { data: axiosData } = await services.OutletsOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

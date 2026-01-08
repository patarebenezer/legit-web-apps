import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponse>(
    ['table-data-uom', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'unit_of_measure_name',
        sortBy:
          sorting.length === 0 || !sorting.find(column => column.id === 'unitOfMeasureName')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        value: columnFilters.find(column => column.id === 'unitOfMeasureValue')?.value as string,
        name: columnFilters.find(column => column.id === 'unitOfMeasureName')?.value as string,
        isBaseUOM: columnFilters.find(column => column.id === 'isBaseUOM')?.value as string
      }

      const { data: axiosData } = await services.uomOnrequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

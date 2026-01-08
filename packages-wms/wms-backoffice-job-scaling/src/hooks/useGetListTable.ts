import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'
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
    ['job-scaling-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        expectedQty: columnFilters.find(column => column.id === 'expectedQty')?.value as string,
        resultQty: columnFilters.find(column => column.id === 'resultQty')?.value as string,
        finishDate: columnFilters.find(column => column.id === 'finishDate')?.value as string,
        jobOrderCode: columnFilters.find(column => column.id === 'jobOrderCode')?.value as string,
        jobOrderDate: columnFilters.find(column => column.id === 'jobOrderDate')?.value as string,
        productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
        productName: columnFilters.find(column => column.id === 'productName')?.value as string,
        status: columnFilters.find(column => column.id === 'status')?.value as string,
        unitOfMeasure: columnFilters.find(column => column.id === 'uOM')?.value as string
      }

      const { data: axiosData } = await services.jobScalingOnRequestGetList(filter)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

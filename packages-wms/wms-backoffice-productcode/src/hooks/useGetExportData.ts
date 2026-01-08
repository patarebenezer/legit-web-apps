import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import type { AxiosError } from 'axios'

interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
}

const useGetExportData = (props: IProps) => {
  const { columnFilters, pagination } = props

  const filter = {
    orderBy: 'createdAt',
    sortBy: 'desc',
    limit: pagination.pageSize,
    pageIndex: pagination.pageIndex,
    code: columnFilters.find(column => column.id === 'code')?.value as string,
    description: columnFilters.find(column => column.id === 'description')?.value as string
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData

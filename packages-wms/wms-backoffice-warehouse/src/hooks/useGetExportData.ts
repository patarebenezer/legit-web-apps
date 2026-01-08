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
    code: columnFilters.find(column => column.id === 'masterWarehouseCode')?.value as string,
    name: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
    address: columnFilters.find(column => column.id === 'masterWarehouseAddress')?.value as string,
    persona: columnFilters.find(column => column.id === 'persona')?.value as 'OUTLET' | 'WAREHOUSE',
    sitesCode: columnFilters.find(column => column.id === 'sitesCode')?.value as string,
    managementCode: columnFilters.find(column => column.id === 'managementCode')?.value as string,
    brandCode: columnFilters.find(column => column.id === 'brandCode')?.value as string
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData

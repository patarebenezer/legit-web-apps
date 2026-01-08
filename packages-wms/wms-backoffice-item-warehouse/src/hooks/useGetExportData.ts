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
    productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
    productName: columnFilters.find(column => column.id === 'productName')?.value as string,
    warehouseName: columnFilters.find(column => column.id === 'masterWarehouseName')?.value as string,
    warehouseCode: columnFilters.find(column => column.id === 'masterWarehouseCode')?.value as string,
    unitOfMeasure: columnFilters.find(column => column.id === 'qtyUnit')?.value as string,
    averagePrice: columnFilters.find(column => column.id === 'averagePrice')?.value as number,
    currentSOH: columnFilters.find(column => column.id === 'currentSOH')?.value as number,
    parStock: columnFilters.find(column => column.id === 'parStock')?.value as number
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData

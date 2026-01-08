import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { AxiosError } from 'axios'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
}

const useGetExcelTemplateUpload = (props: IProps) => {
  const { columnFilters, pagination } = props

  const filter = {
    orderBy: 'createdAt',
    sortBy: 'desc',
    limit: pagination.pageSize,
    pageIndex: pagination.pageIndex,
    productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
    productName: columnFilters.find(column => column.id === 'productName')?.value as string,
    materialProductCode: columnFilters.find(column => column.id === 'materialProductCode')?.value as string,
    materialProductName: columnFilters.find(column => column.id === 'materialProductName')?.value as string,
    qtyUnit: columnFilters.find(column => column.id === 'qtyUnit')?.value as string,
    unitOfMeasure: columnFilters.find(column => column.id === 'unitOfMeasure')?.value as string,
    substituteProductCode: columnFilters.find(column => column.id === 'substituteProductCode')?.value as string,
    substituteSeq: columnFilters.find(column => column.id === 'substituteSeq')?.value as string,
    scrapFactor: columnFilters.find(column => column.id === 'scrapFactor')?.value as string,
    deductWarehouseTypeName: columnFilters.find(column => column.id === 'deductWarehouseTypeName')?.value as string,
    isBackflush: columnFilters.find(column => column.id === 'isBlackflush')?.value as string,
    yield: columnFilters.find(column => column.id === 'yield')?.value as string,
    yieldUom: columnFilters.find(column => column.id === 'yieldUom')?.value as string
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExcelTemplateUpdate(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExcelTemplateUpload

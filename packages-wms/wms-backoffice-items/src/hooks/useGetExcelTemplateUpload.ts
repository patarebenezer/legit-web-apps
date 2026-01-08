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
    itemCode: columnFilters.find(column => column.id === 'itemCode')?.value as string,
    productName: columnFilters.find(column => column.id === 'productName')?.value as string,
    baseUnitOfMeasureValue: columnFilters.find(column => column.id === 'baseUnitOfMeasureValue')?.value as string,
    source: columnFilters.find(column => column.id === 'source')?.value as string,
    productCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
    isActive: columnFilters.find(column => column.id === 'materialStatus')?.value as boolean,
    pOToleranceOver: columnFilters.find(column => column.id === 'pOToleranceOver')?.value as number,
    taxable: columnFilters.find(column => column.id === 'taxable')?.value as string
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExcelTemplateUpdate(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExcelTemplateUpload

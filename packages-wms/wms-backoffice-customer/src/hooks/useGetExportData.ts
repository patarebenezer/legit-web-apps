import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { ColumnFiltersState } from '@tanstack/react-table'
import type { AxiosError } from 'axios'

interface IProps {
  columnFilters: ColumnFiltersState | []
}

const useGetExportData = (props: IProps) => {
  const { columnFilters } = props

  const filter = {
    code: columnFilters.find(column => column.id === 'code')?.value as string,
    name: columnFilters.find(column => column.id === 'name')?.value as string,
    address: columnFilters.find(column => column.id === 'address')?.value as string,
    priceGroupNumber: columnFilters.find(column => column.id === 'masterPriceGroupNumber')?.value as number
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData

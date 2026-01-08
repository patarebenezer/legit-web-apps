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
    value: columnFilters.find(column => column.id === 'unitOfMeasureValue')?.value as string,
    name: columnFilters.find(column => column.id === 'name')?.value as string,
    isBaseUOM: columnFilters.find(column => column.id === 'isBaseUOM')?.value as boolean
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData

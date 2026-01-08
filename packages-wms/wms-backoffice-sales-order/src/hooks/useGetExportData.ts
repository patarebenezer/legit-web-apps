/* Third Party Imports */
import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'
import { getColumnValue } from 'src/utils'

/* Type Imports */
import type { AxiosError } from 'axios'
import type { ColumnFiltersState } from '@tanstack/react-table'

interface IProps {
  columnFilters: ColumnFiltersState | []
}

const useGetExportData = (props: IProps) => {
  const { columnFilters } = props

  const filter = {
    transferRequestCode: columnFilters.find(column => column.id === 'transferRequestCode')?.value as string,
    deliveryDateStart: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[0],
    deliveryDateEnd: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'deliveryDate' })?.[1],
    originMasterWarehouseName: columnFilters.find(column => column.id === 'originMasterWarehouseName')?.value as string,
    destinationMasterWarehouseName: columnFilters.find(column => column.id === 'destinationMasterWarehouseName')
      ?.value as string,
    notes: columnFilters.find(column => column.id === 'notes')?.value as string,
    transferRequestStatus: columnFilters.find(column => column.id === 'transferRequestStatus')?.value as string
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData

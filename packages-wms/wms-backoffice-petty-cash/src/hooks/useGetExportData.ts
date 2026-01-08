import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'
import { getColumnValue } from 'src/utils'

import type { AxiosError } from 'axios'
import type { ColumnFiltersState } from '@tanstack/react-table'

type TParams = {
  columnFilters: ColumnFiltersState | []
  sites?: string
}

const useGetExportData = (params: TParams) => {
  const { columnFilters, sites } = params

  const filter = {
    code: columnFilters.find(column => column.id === 'code')?.value as string,
    submitDateFrom: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'createdAt' })?.[0]?.toString(),
    submitDateTo: getColumnValue<(Date | undefined)[]>({ columnFilters, columnId: 'createdAt' })?.[1]?.toString(),
    warehouse: columnFilters.find(column => column.id === 'warehouse')?.value as string,
    reason: columnFilters.find(column => column.id === 'reason')?.value as string,
    amount: columnFilters.find(column => column.id === 'amount')?.value as number,
    sites
  }

  const data = useMutation<Blob, AxiosError>(async () => {
    const response = await services.getExportData(filter)
    if (!response) return Promise.reject('Error While Exporting Data')
    return response.data
  })

  return data
}

export default useGetExportData

import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState } from '@tanstack/react-table'
import { TParamsCheckbox } from 'src/types'

interface TPops {
  columnFilters: ColumnFiltersState | []
  sites?: string
}

const usePostPickIdMainTable = (props: TPops) => {
  const { columnFilters, sites } = props
  const data = useMutation(async (payload: TParamsCheckbox) => {
    const filter = {
      status: columnFilters.find(column => column.id === 'status')?.value as string,
      date: columnFilters.find(column => column.id === 'date')?.value as string,
      inventoryAdjustmentNumber: columnFilters.find(column => column.id === 'inventoryAdjustmentNumber')
        ?.value as string,
      warehouseName: columnFilters.find(column => column.id === 'warehouseName')?.value as string,
      type: columnFilters.find(column => column.id === 'type')?.value as string,
      sites,
      brand: columnFilters.find(column => column.id === 'brand')?.value as string
    }
    return await services.postPickIdMainTable(payload, filter)
  })
  return data
}

export default usePostPickIdMainTable

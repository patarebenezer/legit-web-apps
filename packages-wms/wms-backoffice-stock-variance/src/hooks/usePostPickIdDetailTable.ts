import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import type { ColumnFiltersState } from '@tanstack/react-table'
import { TParamsCheckbox, TPropsDetail } from 'src/types'

interface TPops {
  columnFilters: ColumnFiltersState | []
  inventoryAdjustmentId: string
}

const usePostPickIdDetailTable = (props: TPops) => {
  const { columnFilters, inventoryAdjustmentId } = props
  const data = useMutation(async (payload: TParamsCheckbox) => {
    const filter: TPropsDetail = {
      itemCode: columnFilters.find(column => column.id === 'productCode')?.value as string,
      expiredDate: columnFilters.find(column => column.id === 'expiredDate')?.value as string,
      itemName: columnFilters.find(column => column.id === 'productName')?.value as string,
      location: columnFilters.find(column => column.id === 'warehouseTypeLocation')?.value as string,
      unitOfMeasureName: columnFilters.find(column => column.id === 'unitOfMeasureName')?.value as string,
      bucketCode: columnFilters.find(column => column.id === 'bucketCode')?.value as string,
      qtyAfter: columnFilters.find(column => column.id === 'qty')?.value as string,
      storage: columnFilters.find(column => column.id === 'storage')?.value as string,
      valueVarianceStart: (columnFilters?.find(column => column.id === 'valueVariance')?.value as number[])?.[0],
      valueVarianceEnd: (columnFilters?.find(column => column.id === 'valueVariance')?.value as number[])?.[1],
      valueCountedStart: (columnFilters?.find(column => column.id === 'valueCounted')?.value as number[])?.[0],
      valueCountedEnd: (columnFilters?.find(column => column.id === 'valueCounted')?.value as number[])?.[1],
      valueStockStart: (columnFilters?.find(column => column.id === 'valueStock')?.value as number[])?.[0],
      valueStockEnd: (columnFilters?.find(column => column.id === 'valueStock')?.value as number[])?.[0]
    }
    return await services.postPickIdDetailTable(payload, filter, inventoryAdjustmentId)
  })
  return data
}

export default usePostPickIdDetailTable

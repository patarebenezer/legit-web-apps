import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail, TPropsDetail } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

type IProps = {
  inventoryAdjustmentId: string
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetDetail = (props: IProps) => {
  const { inventoryAdjustmentId, columnFilters, pagination, sorting } = props

  const data = useQuery<IApiResponseDetail>(
    ['stock-variance-detail', inventoryAdjustmentId, columnFilters, pagination, sorting],
    async () => {
      const filter: TPropsDetail = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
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
        valueStockEnd: (columnFilters?.find(column => column.id === 'valueStock')?.value as number[])?.[1],
        priceStart: (columnFilters?.find(column => column.id === 'price')?.value as number[])?.[0],
        priceEnd: (columnFilters?.find(column => column.id === 'price')?.value as number[])?.[1]
      }
      const { data: axiosData } = await services.getDetailStockVariance(inventoryAdjustmentId, filter)
      return axiosData
    },
    {
      enabled: inventoryAdjustmentId !== '-99',
      cacheTime: 0,
      keepPreviousData: true
    }
  )
  return data
}

export default useGetDetail

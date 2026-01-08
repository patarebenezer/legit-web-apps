import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseDetail, IPropsDetail } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

type IProps = {
  inventoryAdjustmentId: string
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
}

const useGetDetail = (props: IProps) => {
  const { columnFilters, inventoryAdjustmentId, pagination, sorting } = props

  const data = useQuery<IApiResponseDetail>(
    [
      'stock-adjustment-detail-daily',
      columnFilters,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
      inventoryAdjustmentId
    ],
    async () => {
      const filter: IPropsDetail = {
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
        storage: columnFilters.find(column => column.id === 'storage')?.value as string
      }

      const { data: axiosData } = await services.getDetail(filter, inventoryAdjustmentId)
      return axiosData
    },
    {
      enabled: Boolean(inventoryAdjustmentId),
      keepPreviousData: true,
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetail

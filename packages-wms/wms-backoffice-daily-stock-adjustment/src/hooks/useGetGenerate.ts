import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiGenerateResponse } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

type IProps = {
  isEnabled: boolean
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  sorting: SortingState | []
  inventoryAdjustmentId: string
}

const useGetGenerate = (props: IProps) => {
  const { isEnabled, columnFilters, inventoryAdjustmentId, pagination, sorting } = props

  const data = useQuery<IApiGenerateResponse>(
    ['stock-adjustment-generate', isEnabled, columnFilters, inventoryAdjustmentId, pagination, sorting],
    async () => {
      const filter = {
        orderBy: 'createdAt',
        sortBy: 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.getGenerate(inventoryAdjustmentId, filter)
      return axiosData
    },
    {
      enabled: isEnabled,
      cacheTime: 0
    }
  )
  return data
}

export default useGetGenerate

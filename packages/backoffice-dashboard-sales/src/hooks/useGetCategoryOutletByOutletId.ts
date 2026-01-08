import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsCategoryOutletByOutletId } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  outletId?: any[] | undefined
  salesModeId?: string[] | undefined
  brandId?: any[] | undefined
  globalFilterMenuCategory: string
  paginationMenuCategory: PaginationState
}

const useGetCategoryOutletByOutletId = (props: IProps) => {
  const { outletId, salesModeId, brandId, paginationMenuCategory, globalFilterMenuCategory } = props

  const data = useQuery(
    [
      'data-category-outlet-by-outletId',
      outletId,
      paginationMenuCategory.pageIndex,
      paginationMenuCategory.pageSize,
      globalFilterMenuCategory
    ],
    async () => {
      const filter: IPropsCategoryOutletByOutletId = {
        outletIds: outletId,
        salesModeIds: salesModeId,
        brandIds: brandId,
        pageSize: paginationMenuCategory.pageSize,
        pageIndex: paginationMenuCategory.pageIndex,
        search: globalFilterMenuCategory
      }
      return await services.dashboardSalesRequestCategoryOutletByOutletId(filter)
    },
    {
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetCategoryOutletByOutletId

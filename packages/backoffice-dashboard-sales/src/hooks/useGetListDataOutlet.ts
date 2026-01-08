import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGetListOutlet } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilterOutlet: string
  paginationOutlet: PaginationState
  group?: string[] | undefined
  brandId?: any[] | undefined
}

const useGetListDataOutlet = (props: IProps) => {
  const { globalFilterOutlet, paginationOutlet, group, brandId } = props

  const data = useQuery(
    ['table-data-outlet', globalFilterOutlet, paginationOutlet.pageIndex, paginationOutlet.pageSize, group, brandId],
    async () => {
      const filter: IPropsGetListOutlet = {
        pageSize: paginationOutlet.pageSize,
        pageIndex: paginationOutlet.pageIndex,
        search: globalFilterOutlet,
        groups: group,
        brandIds: brandId
      }

      return await services.dashboardSalesRequestGetListOutlet(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListDataOutlet

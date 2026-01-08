import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsGetListOutlet } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilterOutlet: string
  paginationOutlet: PaginationState
}

const useGetListDataByOutlet = (props: IProps) => {
  const { globalFilterOutlet, paginationOutlet } = props

  const data = useQuery(
    ['table-data-by-outlet', globalFilterOutlet, paginationOutlet.pageIndex, paginationOutlet.pageSize],
    async () => {
      const filter: IPropsGetListOutlet = {
        pageSize: paginationOutlet.pageSize,
        pageIndex: paginationOutlet.pageIndex,
        search: globalFilterOutlet
      }

      return await services.salesRecapRequestGetListOutlet(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListDataByOutlet

import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import type { PaginationState } from '@tanstack/react-table'
import { IPropsGetDataBrand } from '../types'

interface IProps {
  globalFilterBrand: string
  paginationBrand: PaginationState
  group?: string[] | undefined
}

const useGetDataBrand = (props: IProps) => {
  const { globalFilterBrand, paginationBrand, group } = props
  const data = useQuery(
    ['data-brand', globalFilterBrand, paginationBrand.pageIndex, paginationBrand.pageSize, group],
    async () => {
      const filter: IPropsGetDataBrand = {
        group: '',
        groups: group,
        status: '',
        search: globalFilterBrand,
        limit: paginationBrand.pageSize,
        page: paginationBrand.pageIndex
      }
      return await services.outletV2OnrequestDataBrand(filter)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetDataBrand

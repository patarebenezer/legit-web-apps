import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  globalFilter: string
  pagination: PaginationState
}

const useGetListTable = (props: IProps) => {
  const { globalFilter, pagination } = props

  const data = useQuery<IApiResponse>(
    ['menu-table-data', globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        name: '',
        shortName: '',
        menuCode: '',
        menuCategoryDetail: '',
        billOfMaterials: '',
        menuCategory: '',
        isActive: null,
        search: globalFilter,
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex
      }

      const { data: axiosData } = await services.menuOnrequestGetList(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  )
  return data
}

export default useGetListTable

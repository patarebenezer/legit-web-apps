import { useQuery } from '@tanstack/react-query'
import * as services from '../../service/index'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  siteCode: string
  globalFilter: string
  pagination: PaginationState
}

const useGetListTable = (props: IProps) => {
  const { globalFilter, pagination, siteCode } = props

  const data = useQuery<any>(
    ['item-vendor-mapping', siteCode, globalFilter, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        site_code: siteCode,
        PageSize: pagination.pageSize,
        QuerySearch: globalFilter,
        paged: true,
        PageNumber: pagination.pageIndex + 1
      }

      const { data: axiosData } = await services.mdItemVendorMappingGetList(filter)
      return axiosData.result
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListTable

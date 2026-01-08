import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IMenuPriceListApiResponse } from '../types'
import type { PaginationState } from '@tanstack/react-table'

interface IProps {
  pagination: PaginationState
  payload: any
  enabled: boolean
}

const useGetListTableMenuPriceList = (props: IProps) => {
  const { pagination, payload, enabled } = props

  const data = useQuery<IMenuPriceListApiResponse>(
    ['menu-pricelist-table-data', payload, pagination.pageIndex, pagination.pageSize],
    async () => {
      const filter = {
        pageSize: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        id: payload?.id || ''
      }
      const { data: axiosData } = await services.onRequestMenuPricelist(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      enabled: enabled
    }
  )
  return data
}

export default useGetListTableMenuPriceList

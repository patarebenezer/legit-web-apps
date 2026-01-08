import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseWarehouseList } from '../types'

const useGetListWarehouseMaster = (searchParam: string) => {
  const data = useQuery<IApiResponseWarehouseList>(
    ['item-warehouse-list-warehouse-master-data', searchParam],
    async () => {
      return await services.itemWarehouseOnRequestGetListWarehouseMaster(searchParam)
    },
    { keepPreviousData: true }
  )
  return data
}

export default useGetListWarehouseMaster

import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailWarehouseResponse } from 'src/types'

type IProps = {
  masterWarehouseId: string
}

const useGetDetailWarehouse = (props: IProps) => {
  const { masterWarehouseId } = props

  const data = useQuery<IApiDetailWarehouseResponse>(
    ['warehouse-detail', masterWarehouseId], // format brand-table-data it namaModule-table-listData
    async () => {
      const { data: axiosData } = await services.warehouseOnrequestDetail(masterWarehouseId)
      return axiosData
    },
    {
      enabled: Boolean(masterWarehouseId),
      cacheTime: 0
    }
  )
  return data
}

export default useGetDetailWarehouse

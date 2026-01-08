import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiDetailItemWarehouseResponse } from 'src/types'

type IProps = {
  productWhId: string
}

const useDetailItemWarehouse = (props: IProps) => {
  const { productWhId } = props

  const data = useQuery<IApiDetailItemWarehouseResponse>(
    ['item-warehouse-detail', productWhId],
    async () => {
      const { data: axiosData } = await services.itemWarehouseOnRequestDetail(productWhId)
      return axiosData
    },
    {
      enabled: Boolean(productWhId),
      cacheTime: 0
    }
  )
  return data
}

export default useDetailItemWarehouse

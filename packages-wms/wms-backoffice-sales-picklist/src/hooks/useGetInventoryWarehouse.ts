import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiInventoryWarehouseResponse } from 'src/types'

type IProps = {
  uniqueCode: string
  pickListId: string | null
}

const useGetInventoryWarehouse = (props: IProps) => {
  const { uniqueCode, pickListId } = props

  const data = useQuery<IApiInventoryWarehouseResponse>(
    ['sales-order-inventory-warehouse', uniqueCode, pickListId],
    async () => {
      const { data: axiosData } = await services.searchOrQrcodeProduct(uniqueCode, pickListId)
      return axiosData
    },
    {
      enabled: Boolean(uniqueCode),
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: false
    }
  )

  return data
}

export default useGetInventoryWarehouse

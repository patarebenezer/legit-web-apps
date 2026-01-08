import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiInventoryWarehouseResponse } from 'src/types'

type IProps = {
  uniqueCode: string
  warehouseId: number
}

const useGetInventoryWarehouse = (props: IProps) => {
  const { uniqueCode, warehouseId } = props

  const data = useQuery<IApiInventoryWarehouseResponse>(
    ['inhouse-transfer-picklist-inventory-warehouse', uniqueCode, warehouseId],
    async () => {
      const { data: axiosData } = await services.inHouseTransferPicklistOnRequestGetInventoryWarehouse(
        uniqueCode,
        warehouseId
      )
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

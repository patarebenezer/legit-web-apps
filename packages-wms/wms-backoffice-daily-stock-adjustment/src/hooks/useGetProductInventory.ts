import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

type TProps = {
  sites: string
  masterWarehouseId?: number
}

const useGetProductInventory = (props: TProps) => {
  const { sites, masterWarehouseId } = props
  const data = useMutation(async (uniqireCode: string) => {
    return await services.getProductInventory(uniqireCode, sites, masterWarehouseId)
  })
  return data
}

export default useGetProductInventory

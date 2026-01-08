import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateWarehouse } from '../types'

type IProps = {
  masterWarehouseId: string
}

const useUpdateWarehouse = (props: IProps) => {
  const { masterWarehouseId } = props

  const data = useMutation(async (payload: IPropsUpdateWarehouse) => {
    return await services.warehouseOnrequestUpdate(payload, masterWarehouseId)
  })
  return data
}

export default useUpdateWarehouse

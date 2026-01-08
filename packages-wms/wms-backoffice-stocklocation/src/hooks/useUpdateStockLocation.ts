import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateStockLocation } from '../types'

type IProps = {
  warehouseTypeId: number
}

const useUpdateStockLocation = (props: IProps) => {
  const { warehouseTypeId } = props

  const data = useMutation(async (payload: IPropsUpdateStockLocation) => {
    return await services.stockLocationOnrequestUpdate(payload, warehouseTypeId)
  })
  return data
}

export default useUpdateStockLocation

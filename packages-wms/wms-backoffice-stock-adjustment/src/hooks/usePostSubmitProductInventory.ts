import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsPostAddProductInventory } from '../types'

interface IProps {
  inventoryAdjustmentId: string
}

const usePostSubmitProductInventory = (props: IProps) => {
  const { inventoryAdjustmentId } = props
  const data = useMutation(async (payload: IParamsPostAddProductInventory) => {
    return await services.postSubmitProductInventory(inventoryAdjustmentId, payload)
  })
  return data
}

export default usePostSubmitProductInventory

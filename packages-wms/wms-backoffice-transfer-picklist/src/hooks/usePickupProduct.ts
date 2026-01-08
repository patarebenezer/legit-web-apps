import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsPickup } from '../types'

type IProps = {
  transferPickListId: string
}

const usePickupProduct = (props: IProps) => {
  const { transferPickListId } = props

  const data = useMutation(async (payload: IParamsPickup) => {
    return await services.pickUpProduct(payload, transferPickListId)
  })
  return data
}

export default usePickupProduct

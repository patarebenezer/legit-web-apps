import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsPickup } from '../types'

type IParams = {
  transferOutId: string
}

const usePostPickupOutlet = (props: IParams) => {
  const { transferOutId } = props
  const data = useMutation(async (payload: IParamsPickup) => {
    return await services.postPickUpOutlet(transferOutId, payload)
  })
  return data
}

export default usePostPickupOutlet

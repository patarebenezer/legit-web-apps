import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsPostSubmit } from '../types'

type TProps = {
  inventoryAdjustmentId: string
}

const usePostSubmitV2 = (props: TProps) => {
  const data = useMutation(async (payload: IParamsPostSubmit) => {
    return await services.postSubmitV2(payload, props.inventoryAdjustmentId)
  })
  return data
}

export default usePostSubmitV2

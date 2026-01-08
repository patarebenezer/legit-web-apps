import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsCoinsAdjustment } from '../types'

const useAddCoinsAdjustment = () => {
  const data = useMutation(async (payload: IPropsCoinsAdjustment) => {
    return await services.coinsAdjustmentOnRequestAdd(payload)
  })
  return data
}

export default useAddCoinsAdjustment

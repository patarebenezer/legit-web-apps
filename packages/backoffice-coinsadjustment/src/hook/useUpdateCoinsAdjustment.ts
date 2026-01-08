import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsCoinsAdjustment } from '../types'

type IProps = {
  coinId: string
}

const useUpdateCoinsAdjustment = (props: IProps) => {
  const { coinId } = props

  const data = useMutation(async (payload: IPropsCoinsAdjustment) => {
    return await services.coinsAdjustmentOnRequestUpdate(payload, coinId)
  })
  return data
}

export default useUpdateCoinsAdjustment

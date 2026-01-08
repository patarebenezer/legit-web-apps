import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsCalculateCoins } from '../types'

const useRecalculateCoins = () => {
  const data = useMutation(async (payload: IPropsCalculateCoins) => {
    return await services.recalculateCoins(payload)
  })
  return data
}

export default useRecalculateCoins

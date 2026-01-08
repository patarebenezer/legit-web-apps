import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsCalculateCoins } from 'src/types'

const useCalculateCoins = () => {
  const data = useMutation(async (payload: IPropsCalculateCoins) => {
    return await services.calculateCoins(payload)
  })
  return data
}

export default useCalculateCoins

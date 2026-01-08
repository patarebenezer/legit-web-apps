import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsCalculateCoins } from '../types'

const useFinishByOutlet = () => {
  const data = useMutation(async (payload: IPropsCalculateCoins) => {
    return await services.finishByOutlet(payload)
  })
  return data
}

export default useFinishByOutlet

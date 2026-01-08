import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { TMoveBasket } from '../types'

const usePutMoveBasket = () => {
  const data = useMutation(async (payload: TMoveBasket) => {
    return await services.putMoveBasket(payload)
  })
  return data
}

export default usePutMoveBasket

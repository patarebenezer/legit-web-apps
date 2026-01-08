import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { TRegisterBasket } from '../types'

const usePutRegisterBasket = () => {
  const data = useMutation(async (payload: TRegisterBasket) => {
    return await services.putRegisterBasket(payload)
  })
  return data
}

export default usePutRegisterBasket

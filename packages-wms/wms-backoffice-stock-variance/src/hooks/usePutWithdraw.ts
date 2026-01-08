import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsWithdraw } from '../types'

const usePutWithdraw = () => {
  const data = useMutation(async (payload: IParamsWithdraw) => {
    return await services.putWithdraw(payload)
  })
  return data
}

export default usePutWithdraw

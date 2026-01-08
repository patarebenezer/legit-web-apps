import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsTopUp } from '../types'

const useTopUpToken = () => {
  const data = useMutation(async (payload: IPropsTopUp) => {
    return await services.tokenOnRequestTopUp(payload)
  })
  return data
}

export default useTopUpToken

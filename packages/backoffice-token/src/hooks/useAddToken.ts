import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsToken } from 'src/types'

const useAddToken = () => {
  const data = useMutation(async (payload: IPropsToken) => {
    return await services.tokenOnRequestAddToken(payload)
  })
  return data
}

export default useAddToken

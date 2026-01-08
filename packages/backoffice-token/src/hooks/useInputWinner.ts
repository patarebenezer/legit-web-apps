import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsInputWinner } from '../types'

const useInputWinner = () => {
  const data = useMutation(async (payload: { id: string; params: IPropsInputWinner[] }) => {
    const { id, params } = payload
    return await services.tokenInputWinner(id, params)
  })
  return data
}

export default useInputWinner

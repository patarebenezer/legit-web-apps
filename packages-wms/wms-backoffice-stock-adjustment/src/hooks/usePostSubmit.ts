import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsPostSubmit } from '../types'

const usePostSubmit = () => {
  const data = useMutation(async (payload: IParamsPostSubmit) => {
    return await services.postSubmit(payload)
  })
  return data
}

export default usePostSubmit

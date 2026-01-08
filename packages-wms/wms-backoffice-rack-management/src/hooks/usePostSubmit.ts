import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { TParamsSubmit } from '../types'

const usePostSubmit = () => {
  const data = useMutation(async (payload: TParamsSubmit) => {
    return await services.postSubmitStorage(payload)
  })
  return data
}

export default usePostSubmit

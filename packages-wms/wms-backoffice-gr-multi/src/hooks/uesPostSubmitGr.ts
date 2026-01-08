import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmitGr } from '../types'

const usePostSubmitGr = () => {
  const data = useMutation(async (payload: IParamsSubmitGr) => {
    return await services.postSubmitGr(payload)
  })
  return data
}

export default usePostSubmitGr

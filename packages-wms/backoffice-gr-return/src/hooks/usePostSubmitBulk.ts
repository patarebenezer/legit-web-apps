import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmitReturnCategory } from '../types'

const usePostSubmitBulk = () => {
  const data = useMutation(async (payload: IParamsSubmitReturnCategory) => {
    return await services.postSubmitReturnCategory(payload)
  })
  return data
}

export default usePostSubmitBulk

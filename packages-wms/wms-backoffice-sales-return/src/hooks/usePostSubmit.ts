import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmit } from '../types'

const usePostSubmit = () => {
  const data = useMutation(async (payload: IParamsSubmit) => {
    return await services.postSubmitSalesReturn(payload)
  })
  return data
}

export default usePostSubmit

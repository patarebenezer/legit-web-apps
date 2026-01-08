import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmit } from '../types'

const usePostDraftSubmit = () => {
  const data = useMutation(async (payload: IParamsSubmit) => {
    return await services.submitDraftSalesOrder(payload)
  })
  return data
}

export default usePostDraftSubmit

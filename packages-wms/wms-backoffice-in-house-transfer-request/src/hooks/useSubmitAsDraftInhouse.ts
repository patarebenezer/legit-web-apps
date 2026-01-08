import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmit } from '../types'

const useSubmitAsDraftInhouse = () => {
  const data = useMutation(async (payload: IParamsSubmit) => {
    return await services.inhouseReqDraft(payload)
  })
  return data
}

export default useSubmitAsDraftInhouse

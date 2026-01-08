import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmit } from '../types'

const useSubmitInhouse = () => {
  const data = useMutation(async (payload: IParamsSubmit) => {
    return await services.inhouseReqSubmit(payload)
  })
  return data
}

export default useSubmitInhouse

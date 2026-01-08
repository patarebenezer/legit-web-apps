import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { TParamsAdd } from '../types'

const usePostSubmit = () => {
  const data = useMutation(async (payload: TParamsAdd) => {
    return await services.postSubmitAddBrand(payload)
  })
  return data
}

export default usePostSubmit

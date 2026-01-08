import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSubmitTemp } from '../types'

const usePostSubmitTemp = () => {
  const data = useMutation(async (payload: IParamsSubmitTemp) => {
    return await services.postSubmitTemp(payload)
  })
  return data
}

export default usePostSubmitTemp

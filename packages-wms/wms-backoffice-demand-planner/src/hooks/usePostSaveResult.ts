import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IPropSaveResult } from 'src/types'

const usePostSaveResult = () => {
  const data = useMutation(async (params: IPropSaveResult) => {
    const response = await services.postSaveResult(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred when get Data')
    }
    return response.data
  })
  return data
}

export default usePostSaveResult

import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IFormValuesHeader } from '../types'

const useAddHeader = () => {
  const data = useMutation(async (payload: IFormValuesHeader) => {
    return await services.addHeader(payload)
  })
  return data
}

export default useAddHeader

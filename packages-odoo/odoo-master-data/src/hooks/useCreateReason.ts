import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { bodyParamsCreateReason } from 'src/types'

const useCreateReason = () => {
  const data = useMutation(async (payload: bodyParamsCreateReason) => {
    const { data: axiosData } = await services.createReason(payload)
    return axiosData
  })
  return data
}

export default useCreateReason

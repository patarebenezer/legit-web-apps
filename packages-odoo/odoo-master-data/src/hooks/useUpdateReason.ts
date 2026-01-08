import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { bodyParamsUpdateReason } from 'src/types'

const useUpdateReason = () => {
  const data = useMutation(async (payload: bodyParamsUpdateReason) => {
    const { data: axiosData } = await services.updateReason(payload)
    return axiosData
  })
  return data
}

export default useUpdateReason

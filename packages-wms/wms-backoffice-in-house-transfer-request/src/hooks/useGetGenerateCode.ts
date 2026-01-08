import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponseGenerateCode } from '../types'

const useGetGenerateCode = () => {
  const data = useMutation<IApiResponseGenerateCode>(async () => {
    const { data: axiosData } = await services.generateCode()
    return axiosData
  })

  return data
}

export default useGetGenerateCode

import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiTransferRequestCodeResponse } from '../types'

const useGetTransferRequestCode = () => {
  const data = useMutation<IApiTransferRequestCodeResponse>(async () => {
    const { data: axiosData } = await services.transferRequestOnrequestGetTransferRequestCode()
    return axiosData
  })

  return data
}

export default useGetTransferRequestCode

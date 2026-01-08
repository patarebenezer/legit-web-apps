import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IPropsWithdrawAuthorize } from 'src/types'

const usePostAuthorizeOrWithdraw = () => {
  const data = useMutation(async (params: IPropsWithdrawAuthorize) => {
    const response = await services.postAuthorizeOrWithdraw(params)
    if (![200, 201].includes(response?.status)) {
      return Promise.reject('An error occurred when get Data')
    }
    return response.data
  })
  return data
}

export default usePostAuthorizeOrWithdraw

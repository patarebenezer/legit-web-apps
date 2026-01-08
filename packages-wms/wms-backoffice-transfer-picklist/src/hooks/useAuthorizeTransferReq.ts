import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAutorize } from '../types'

const useAuthorizeTransferReq = () => {
  const data = useMutation(async (params: IPropsAutorize) => {
    return await services.authorizeTransferReq(params)
  })
  return data
}

export default useAuthorizeTransferReq

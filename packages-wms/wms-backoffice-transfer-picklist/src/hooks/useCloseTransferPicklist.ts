import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAutorize } from '../types'

const useCloseTransferPicklist = () => {
  const data = useMutation(async (params: IPropsAutorize) => {
    return await services.closeTransferPicklist(params)
  })
  return data
}

export default useCloseTransferPicklist

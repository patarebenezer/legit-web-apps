import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsEnd } from '../types'

const useCloseTransferPicklist = () => {
  const data = useMutation(async (params: IPropsEnd) => {
    return await services.closeTransferPicklist(params)
  })
  return data
}

export default useCloseTransferPicklist

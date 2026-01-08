import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { ITypeEndPickList } from '../types'

const useEndPicklist = () => {
  const data = useMutation(async (params: ITypeEndPickList) => {
    return await services.endTransferPicklist(params)
  })
  return data
}

export default useEndPicklist

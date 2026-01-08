import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAutorize } from '../types'

const useStartPicklist = () => {
  const data = useMutation(async (params: IPropsAutorize) => {
    return await services.startTransferPicklist(params)
  })
  return data
}

export default useStartPicklist

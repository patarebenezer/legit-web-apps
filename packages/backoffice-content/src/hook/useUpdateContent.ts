import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsContent } from '../types'

const useUpdateContent = () => {
  const data = useMutation(async (payload: IPropsContent) => {
    return await services.contentOnRequestUpdate(payload)
  })
  return data
}

export default useUpdateContent

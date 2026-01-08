import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteContent } from '../types'

const useDeleteContent = () => {
  const data = useMutation(async (payload: IPropsDeleteContent) => {
    return await services.contentOnrequestDelete(payload)
  })
  return data
}

export default useDeleteContent

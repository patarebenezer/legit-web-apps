import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsDeleteShortVideo } from '../types'

const useDeleteComment = () => {
  const data = useMutation(async (payload: IPropsDeleteShortVideo) => {
    return await services.shortVideoOnrequestDelete(payload)
  })
  return data
}

export default useDeleteComment

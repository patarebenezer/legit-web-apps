import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsHide } from '../types'

const useDeleteShortVideo = () => {
  const data = useMutation(async (payload: IPropsHide) => {
    return await services.shortVideoOnrequestDeleteComment(payload)
  })
  return data
}

export default useDeleteShortVideo

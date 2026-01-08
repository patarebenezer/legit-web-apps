import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListShortVideo } from '../types'

const useAddShortVideo = () => {
  const data = useMutation(async (payload: IListShortVideo) => {
    return await services.shortVideoOnRequestAdd(payload)
  })
  return data
}

export default useAddShortVideo

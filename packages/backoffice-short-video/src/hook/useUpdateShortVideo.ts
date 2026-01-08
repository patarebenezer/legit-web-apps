import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IListShortVideo } from '../types'

const useUpdateShortVideo = () => {
  const data = useMutation(async (payload: IListShortVideo) => {
    return await services.shortVideoOnRequestUpdate(payload)
  })
  return data
}

export default useUpdateShortVideo

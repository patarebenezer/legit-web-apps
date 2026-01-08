import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsHide } from 'src/types'

const useHideComment = () => {
  const data = useMutation(async (payload: IPropsHide) => {
    return services.shortVideoOnRequestHide(payload)
  })
  return data
}

export default useHideComment

import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsContent } from '../types'

const useAddContent = () => {
  const data = useMutation(async (payload: IPropsContent) => {
    return await services.contentOnRequestAdd(payload)
  })
  return data
}

export default useAddContent

import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddJobPickList } from '../types'

const useAddJobPickList = () => {
  const data = useMutation(async (payload: IPropsAddJobPickList) => {
    return await services.jobOrderOnRequestAddJobPickList(payload)
  })
  return data
}

export default useAddJobPickList

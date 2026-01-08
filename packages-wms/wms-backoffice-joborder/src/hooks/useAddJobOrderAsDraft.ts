import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddJobOrder } from '../types'

const useAddJobOrderAsDraft = () => {
  const data = useMutation(async (payload: IPropsAddJobOrder) => {
    return await services.jobOrderOnRequestAddAsDraft(payload)
  })
  return data
}

export default useAddJobOrderAsDraft

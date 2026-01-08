import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddReason } from '../types'

const useRegisterReason = () => {
  const data = useMutation(async (payload: IPropsAddReason) => {
    const response = await services.reasonOnRequestAdd(payload)
    if (!response) return Promise.reject('Error While Registering Reason')
    return response
  })
  return data
}

export default useRegisterReason

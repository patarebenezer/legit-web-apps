import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddMiscIn } from 'src/types'

const useRegisterMiscIn = () => {
  const data = useMutation(async (params: IPropsAddMiscIn) => {
    const response = await services.miscInOnRequestAdd(params)
    if (!response) return Promise.reject('Error Submitting Misc In')
    return response
  })

  return data
}

export default useRegisterMiscIn

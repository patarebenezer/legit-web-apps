import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddMiscOut } from 'src/types'

const useRegisterMiscOut = () => {
  const data = useMutation(async (params: IPropsAddMiscOut) => {
    const response = await services.postMiscOutSubmit(params)
    if (!response) return Promise.reject('Error Submitting Misc Out')
    return response
  })

  return data
}

export default useRegisterMiscOut

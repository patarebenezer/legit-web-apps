/* Third Party Imports */
import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

import type { IPropsAddReturnIn } from 'src/types'

const useRegisterReturnIn = () => {
  const data = useMutation(async (payload: IPropsAddReturnIn) => {
    const response = await services.returnInOnRequestAdd(payload)
    if (response?.status !== 200) return Promise.reject('Error While Registering Return In')
    return response.data
  })
  return data
}

export default useRegisterReturnIn

import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

import type { IPropsAddUser } from 'src/types'

const useAddUser = () => {
  const data = useMutation(async (payload: IPropsAddUser) => {
    const response = await services.userOnRequestAdd(payload)
    if (!response) return Promise.reject('An error occurred when adding user')
    return response
  })

  return data
}

export default useAddUser

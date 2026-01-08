import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'

import type { AxiosError } from 'axios'
import type { IPropsAddUserRole } from 'src/types'

const useAddRole = () => {
  const data = useMutation<unknown, AxiosError, IPropsAddUserRole>(async payload => {
    const response = await services.userRoleOnrequestAdd(payload)
    if (!response) return Promise.reject('An error occurred while adding role')
    return response.data
  })

  return data
}

export default useAddRole

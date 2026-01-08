import { useMutation } from '@tanstack/react-query'
import * as services from 'src/service'
import type { IPropsUpdateUserRole } from 'src/types'

type IProps = {
  userRoleId: string
}

const useUpdateUserRole = (props: IProps) => {
  const { userRoleId } = props

  const data = useMutation(async (payload: IPropsUpdateUserRole) => {
    const response = await services.userRoleOnrequestUpdate(payload, userRoleId)
    if (!response) return Promise.reject('An error occurred while updating role')
    return response.data
  })

  return data
}

export default useUpdateUserRole

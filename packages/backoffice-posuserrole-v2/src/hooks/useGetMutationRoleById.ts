import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useMutationGetListRoleById = () => {
  const data = useMutation(async (payload: any) => {
    return await services.onGetDetailListRole(payload)
  })
  return data
}

export default useMutationGetListRoleById

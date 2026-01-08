import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IUpdateRoleMenu } from 'src/types'

const useUpdateRoleMenu = () => {
  const data = useMutation(async (payload: IUpdateRoleMenu) => {
    return await services.updateRoleMenu(payload)
  })
  return data
}

export default useUpdateRoleMenu

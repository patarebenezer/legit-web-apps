import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  posUserRoleId: string
}

const useUpdateListRole = (props: IProps) => {
  const { posUserRoleId } = props
  const data = useMutation(async (payload: any) => {
    return await services.onUpdateListRole(payload, posUserRoleId)
  })
  return data
}

export default useUpdateListRole

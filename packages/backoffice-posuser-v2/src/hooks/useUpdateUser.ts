import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

interface IProps {
  posUserId: string
}

const useUpdateUser = (props: IProps) => {
  const { posUserId } = props
  const data = useMutation(async (payload: any) => {
    return await services.onUpdateListUser(payload, posUserId)
  })
  return data
}

export default useUpdateUser

import * as services from 'src/service'
import { useMutation } from '@tanstack/react-query'

import type { IPropsUpdateUser } from 'src/types'

type IProps = {
  id: string
}

const useUpdateUser = (props: IProps) => {
  const { id } = props

  const data = useMutation(async (payload: IPropsUpdateUser) => {
    return await services.userOnRequestUpdate(payload, id)
  })

  return data
}

export default useUpdateUser

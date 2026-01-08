import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsUpdateNPS } from '../types'

interface IProps {
  status: string
}

const useUpdateNPS = (props: IProps) => {
  const { status } = props

  const data = useMutation(async (payload: IPropsUpdateNPS) => {
    return await services.NPSOnRequestUpdate(payload, status)
  })
  return data
}

export default useUpdateNPS

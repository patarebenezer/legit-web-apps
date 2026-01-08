import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsNPS } from '../types'

interface IProps {
  status: string
}

const useAddNPS = (props: IProps) => {
  const { status } = props

  const data = useMutation(async (payload: IPropsNPS) => {
    return await services.NPSOnRequestAdd(payload, status)
  })
  return data
}

export default useAddNPS

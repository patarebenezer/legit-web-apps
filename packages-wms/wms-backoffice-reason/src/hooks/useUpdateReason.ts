import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsAddReason } from '../types'

interface IProps {
  masterReasonId: string
}

const useUpdateReason = (props: IProps) => {
  const { masterReasonId } = props

  const data = useMutation(async (payload: IPropsAddReason) => {
    const response = await services.reasonOnRequestUpdate(masterReasonId, payload)
    if (!response) return Promise.reject('Error While Updating Reason')
    return response
  })

  return data
}

export default useUpdateReason

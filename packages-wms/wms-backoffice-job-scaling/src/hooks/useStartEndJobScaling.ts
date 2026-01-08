import { useMutation } from '@tanstack/react-query'
import { IPropsStartOrEndJobScaling } from 'src/types'
import * as services from '../service/index'

type IProps = {
  jobOrderId: string
}

const useStartEndJobScaling = (params: IProps) => {
  const { jobOrderId } = params

  const data = useMutation(async (payload: IPropsStartOrEndJobScaling) => {
    return await services.jobScalingOnRequestStartOrEnd(jobOrderId, payload)
  })

  return data
}

export default useStartEndJobScaling

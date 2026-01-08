import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsParamUpdate } from '../types'

type IProps = {
  transferInvestigateId: string
}

const usePutUpdate = (props: IProps) => {
  const { transferInvestigateId } = props

  const data = useMutation(async (payload: IPropsParamUpdate) => {
    return await services.putUpdate(transferInvestigateId, payload)
  })
  return data
}

export default usePutUpdate

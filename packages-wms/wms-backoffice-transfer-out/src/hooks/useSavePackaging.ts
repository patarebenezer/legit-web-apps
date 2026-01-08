import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IParamsSavePackaing } from '../types'

type IProps = {
  transferOutId: string
}

const useSavePackaging = (props: IProps) => {
  const { transferOutId } = props

  const data = useMutation(async (payload: IParamsSavePackaing) => {
    return await services.savePackagingResult(payload, transferOutId)
  })
  return data
}

export default useSavePackaging

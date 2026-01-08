import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { TParamsUpdate } from '../types'

type TProps = {
  masterStorageId: string
}

const usePutSubmit = (props: TProps) => {
  const data = useMutation(async (payload: TParamsUpdate) => {
    return await services.putSubmitStorage(payload, props.masterStorageId)
  })
  return data
}

export default usePutSubmit

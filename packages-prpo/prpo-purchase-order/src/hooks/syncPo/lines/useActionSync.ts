import { useMutation } from '@tanstack/react-query'
import { IFormSyncAction } from 'src/types'
import * as services from '../../../service'

const useActionSync = () => {
  const data = useMutation(async (payload: IFormSyncAction) => {
    return await services.poSyncAction(payload)
  })
  return data
}

export default useActionSync

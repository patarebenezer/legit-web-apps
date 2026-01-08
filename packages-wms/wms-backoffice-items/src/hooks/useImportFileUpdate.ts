import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useImportFileUpdate = () => {
  const data = useMutation(async (payload: any) => {
    return await services.postImportFileUpdate(payload)
  })
  return data
}

export default useImportFileUpdate

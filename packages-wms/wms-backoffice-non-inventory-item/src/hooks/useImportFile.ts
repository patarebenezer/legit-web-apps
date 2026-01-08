import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'

const useImportFile = () => {
  const data = useMutation(async (payload: any) => {
    return await services.postImportFile(payload)
  })
  return data
}

export default useImportFile

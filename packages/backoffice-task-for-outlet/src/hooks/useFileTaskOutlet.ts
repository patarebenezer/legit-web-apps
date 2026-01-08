import { useMutation } from '@tanstack/react-query'
import * as services from '../services/index'

const useFileTaskOutlet = () => {
  const data = useMutation(async (payload: any) => {
    return await services.uploadFileTaskOutlet(payload)
  })
  return data
}

export default useFileTaskOutlet

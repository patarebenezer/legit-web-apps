import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useCreateFoc = () => {
  const data = useMutation(async (payload: any) => {
    return await services.createFoc(payload)
  })
  return data
}

export default useCreateFoc

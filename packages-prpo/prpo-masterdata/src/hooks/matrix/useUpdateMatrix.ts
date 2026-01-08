import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'

const useUpdateMatrix = () => {
  const data = useMutation(async (payload: any) => {
    return await services.updateMatrix(payload)
  })
  return data
}

export default useUpdateMatrix

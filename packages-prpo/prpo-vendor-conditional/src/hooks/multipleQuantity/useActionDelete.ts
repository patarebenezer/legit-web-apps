import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { PayloadDeleteMultiply } from 'src/types'

const useActionDelete = () => {
  const data = useMutation(async (payload: PayloadDeleteMultiply) => {
    return await services.multiplyActionDelete(payload)
  })
  return data
}

export default useActionDelete

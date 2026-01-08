import { useMutation } from '@tanstack/react-query'
import { FormCreateRfq } from 'src/types'
import * as services from '../../service'

const useCreateRfq = () => {
  const data = useMutation(async (payload: FormCreateRfq) => {
    return await services.createRfq(payload)
  })
  return data
}

export default useCreateRfq

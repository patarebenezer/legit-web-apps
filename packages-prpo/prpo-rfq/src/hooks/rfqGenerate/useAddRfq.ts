import { useMutation } from '@tanstack/react-query'
import { FormCreateRfq } from 'src/types'
import * as services from '../../service'

const useAddRfq = () => {
  const data = useMutation(async (payload: FormCreateRfq) => {
    return await services.addRfq(payload)
  })
  return data
}

export default useAddRfq

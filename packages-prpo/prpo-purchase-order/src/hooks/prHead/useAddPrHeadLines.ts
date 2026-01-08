import { useMutation } from '@tanstack/react-query'
import { FormAddPoLine } from 'src/types'
import * as services from '../../service'

const useAddPrHead = () => {
  const data = useMutation(async (payload: FormAddPoLine) => {
    return await services.updatePOLine(payload)
  })
  return data
}

export default useAddPrHead

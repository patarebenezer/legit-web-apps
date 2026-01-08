import { useMutation } from '@tanstack/react-query'
import { FormAddPrHead } from 'src/types'
import * as services from '../../service'

const useAddPrHead = () => {
  const data = useMutation(async (payload: FormAddPrHead) => {
    return await services.addPrHead(payload)
  })
  return data
}

export default useAddPrHead
